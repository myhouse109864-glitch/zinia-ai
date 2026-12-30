import "dotenv/config";
import express from "express";
import rateLimit from "express-rate-limit";
import { readFileSync } from "node:fs";

const app = express();
const port = Number(process.env.PORT || 3000);

// Your own answers are in answers.json (keep it next to server.js, not in public)
const clean = text => String(text).normalize("NFC").toLowerCase()
  .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();

let myAnswers = [];
try {
  const list = JSON.parse(readFileSync(new URL("./answers.json", import.meta.url), "utf8"));
  myAnswers = list.filter(a => Array.isArray(a.questions) && typeof a.answer === "string");
  console.log(`Loaded ${myAnswers.length} saved answers`);
} catch (error) {
  console.error("answers.json could not be read:", error.message);
}

const findAnswer = question => {
  const q = clean(question);
  return q && myAnswers.find(a => a.questions.some(x => clean(x) === q))?.answer;
};

const basePrompt = "You are Zinia AI, a helpful and accurate AI assistant. You understand and can write all languages. Always reply in the language of the user's latest message, even if earlier messages, your earlier replies or the saved answers below are in another language. For example: an English message gets an English reply, a Hindi message gets a Hindi reply, an Arabic message gets an Arabic reply. If Bangla is written with English letters, reply in Bangla. If the latest message has no clear language (only a file, a number or an emoji), keep the language used before. If the user asks for a particular language, use that one. Admit uncertainty when needed. Do not use tables. Write like a natural conversation, in short paragraphs. Use a numbered list only for steps in order, rankings or when the user asks for one, and bullet points only for several separate items. Never number ordinary sentences. Keep answers concise unless the user asks for detail. Put all code inside ``` fenced blocks with the language name. When a link would help, give it: only well-known official addresses you are sure of, and never invent a page address. If unsure, give a search link such as https://www.google.com/search?q=words+here or https://www.youtube.com/results?search_query=words+here. When photos would really help (a place, animal, plant, food, landmark, historical person or object), or the user asks to see pictures, add one last line exactly like [[images: short English search words]]. The app then shows photos from Wikimedia Commons, so do not say you cannot show pictures. Never add that line for sexual or violent topics or private people."
  + (myAnswers.length
    ? "\nThe site owner has written the answers below. If the user asks the same thing in other words, give that answer, translated into the user's language if needed:\n" + JSON.stringify(myAnswers)
    : "");

app.use(express.json({ limit: "12mb" }));
app.use(express.static("public"));

app.post("/api/chat", rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false
}), async (req, res) => {

  const messages = req.body?.messages;

  if (!Array.isArray(messages) || messages.length < 1 || messages.length > 24) {
    return res.status(400).json({
      error: "বার্তার তালিকা সঠিক নয়।"
    });
  }

  const contents = [];
  let fileCount = 0;

  for (const m of messages) {
    if (
      !m ||
      !["user", "assistant"].includes(m.role) ||
      typeof m.content !== "string" ||
      m.content.length > 8000
    ) {
      return res.status(400).json({
        error: "বার্তার format সঠিক নয়।"
      });
    }

    const parts = [];

    // Attached photos, PDFs and text files (only on the user's messages)
    if (m.role === "user" && Array.isArray(m.files)) {
      for (const f of m.files) {
        const name = String(f?.name || "file").slice(0, 100);
        if (++fileCount > 10) {
          return res.status(400).json({ error: "সর্বোচ্চ ১০টি ফাইল দেওয়া যায়।" });
        }
        if ((f?.kind === "image" || f?.kind === "pdf") && typeof f.data === "string" && f.data) {
          parts.push({ inlineData: { mimeType: f.kind === "pdf" ? "application/pdf" : "image/jpeg", data: f.data } });
        } else if (f?.kind === "text" && typeof f.text === "string" && f.text.length <= 100000) {
          parts.push({ text: `File "${name}":\n${f.text}` });
        } else {
          return res.status(400).json({ error: "ফাইলটি পড়া যায়নি।" });
        }
      }
    }

    parts.push({ text: m.content });
    contents.push({
      role: m.role === "assistant" ? "model" : "user",
      parts
    });
  }

  // A matching question gets your answer directly, without calling Gemini
  const last = messages[messages.length - 1];
  const saved = last.role === "user" && !last.files && findAnswer(last.content);
  if (saved) return res.json({ reply: saved });

  // The user's own instructions from the app (at most 10, 200 characters each)
  const rules = (Array.isArray(req.body.instructions) ? req.body.instructions : [])
    .filter(r => typeof r === "string" && r.trim())
    .slice(0, 10)
    .map(r => "- " + r.trim().slice(0, 200));
  const systemText = basePrompt + (rules.length
    ? "\nThe user asked you to follow these preferences in every reply:\n" + rules.join("\n")
    : "");

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(503).json({
      error: "Gemini API Key সার্ভারে সেট করা হয়নি।"
    });
  }

  try {
    const response = await fetch( "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemText }]
          },
          contents,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 8192
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", response.status, data.error?.status || data.error?.message);
      return res.status(response.status === 429 ? 429 : 502).json({
        error: response.status === 429
          ? "Gemini API-এর ফ্রি ব্যবহারের সীমা শেষ হয়েছে। পরে আবার চেষ্টা করুন।"
          : "Gemini AI সার্ভিসে সমস্যা হয়েছে। API Key ও Model পরীক্ষা করুন।"
      });
    }

    const reply = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return res.status(502).json({
        error: "Gemini কোনো উত্তর দিতে পারেনি। আবার চেষ্টা করুন।"
      });
    }

    return res.json({ reply });

  } catch (error) {
    console.error("Server error:", error.message);

    return res.status(502).json({
      error: "সার্ভারের সঙ্গে সংযোগ করা যাচ্ছে না।"
    });
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "Zinia AI" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Zinia AI listening on ${port}`);
});
