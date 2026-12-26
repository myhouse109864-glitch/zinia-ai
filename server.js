import "dotenv/config";
import express from "express";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json({ limit: "32kb" }));
app.use(express.static("public"));

app.post("/api/chat", rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false
}), async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "সার্ভারে OPENAI_API_KEY সেট করা হয়নি।" });
  }

  const messages = req.body?.messages;
  if (!Array.isArray(messages) || messages.length < 1 || messages.length > 24) {
    return res.status(400).json({ error: "বার্তার তালিকা সঠিক নয়।" });
  }

  const input = [];
  for (const m of messages) {
    if (!m || !["user", "assistant"].includes(m.role) ||
        typeof m.content !== "string" || m.content.length > 8000) {
      return res.status(400).json({ error: "বার্তার format সঠিক নয়।" });
    }
    input.push({ role: m.role, content: m.content });
  }

  try {
    const client = new OpenAI({ apiKey });
    const result = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "You are Zinia AI, a helpful and accurate assistant. Reply in the language the user uses. If the user writes in Bangla, answer in natural Bangla. Admit uncertainty when needed.",
      input,
      store: false
    });
    res.json({ reply: result.output_text || "দুঃখিত, উত্তর তৈরি করা যায়নি।" });
  } catch (err) {
    console.error("OpenAI API error:", err?.status || err?.message || "unknown");
    res.status(502).json({ error: "AI সার্ভিসে সমস্যা হয়েছে। API key, billing ও model setting পরীক্ষা করুন।" });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true, app: "Zinia AI" }));

app.listen(port, "0.0.0.0", () => {
  console.log(`Zinia AI listening on ${port}`);
});
