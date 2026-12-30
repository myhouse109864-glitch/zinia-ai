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
  + " Your training data is older than today's date. For release dates, prices, office holders, sports results and other things that change, say that your information may be out of date. A date that was only announced or expected when you learned it may have been moved, so do not state it as something that happened. If you do not know a fact, say you do not know; never guess a date or a number."
  + " For maths and science problems, write the way a student writes in a Bangladeshi exam notebook. Never use LaTeX or dollar signs. Write powers as superscripts (x², x³, (x − y)²) and use × ÷ √ θ directly. Start at once with the solution: no introduction, no restating that you are solving it, no picture and no [[images: ]] line. In Bangla use the short headings দেওয়া আছে, আমরা জানি, প্রদত্ত রাশি, মান বসিয়ে পাই, অতএব, and end with নির্ণেয় মান or উত্তর. Put each step on its own line with very few words."
  + (myAnswers.length
    ? "\nThe site owner has written the answers below. If the user asks the same thing in other words, give that answer, translated into the user's language if needed. Copy its dates, years, numbers and names exactly as written (only translate them); never add to, recalculate or shift a date because of today's date:\n" + JSON.stringify(myAnswers)
    : "");

// The current date and time in the user's own time zone (Bangladesh if unknown)
const timeNote = zone => {
  const format = timeZone => new Intl.DateTimeFormat("en-GB", {
    timeZone, weekday: "long", day: "numeric", month: "long", year: "numeric",
    hour: "numeric", minute: "2-digit", hour12: true
  }).format(new Date());
  let timeZone = typeof zone === "string" && zone ? zone.slice(0, 60) : "Asia/Dhaka", now;
  try { now = format(timeZone); } catch { timeZone = "Asia/Dhaka"; now = format(timeZone); }
  return `\nThe current date and time for the user is ${now} (time zone ${timeZone}). This is correct: trust it over your training data and over any earlier reply in the chat. Use it for questions about today's date, day, year, time, or whether it is day or night. You do not have live news, so say so if asked about recent events you cannot know.`;
};

// True when both texts are written mainly in the same script
const script = text => ["Bengali", "Latin", "Arabic", "Devanagari"]
  .map(name => [name, (String(text).match(new RegExp(`\\p{Script=${name}}`, "gu")) || []).length])
  .sort((a, b) => b[1] - a[1])[0][0];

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
  let saved = last.role === "user" && !last.files && findAnswer(last.content);
  // A saved answer in another language goes through Gemini, which translates it
  if (saved && script(saved) !== script(last.content)) saved = null;
  if (saved) return res.json({ reply: saved });

  // The user's own instructions from the app (at most 10, 200 characters each)
  const rules = (Array.isArray(req.body.instructions) ? req.body.instructions : [])
    .filter(r => typeof r === "string" && r.trim())
    .slice(0, 10)
    .map(r => "- " + r.trim().slice(0, 200));
  // Remind the model of the language rule right next to the newest message
  if (last.role === "user") {
    contents[contents.length - 1].parts.push({
      text: "(App note, not written by the user; do not mention it. Reply in the language of the user's message above, even if this chat used another language before. Exception: if the user asked for a particular language, in this message, earlier in this chat as a lasting choice, or in their preferences, use that language.)"
    });
  }

  const systemText = basePrompt + timeNote(req.body.timeZone) + (rules.length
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
            temperature: 0.3,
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
