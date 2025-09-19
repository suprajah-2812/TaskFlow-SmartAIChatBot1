import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

let model; // will initialize lazily inside the route

/**
 * Helper: Get AI-generated tips based on a given task title
 */
async function getTipsForTask(title) {
  const prompt = `Give 3 short, practical productivity tips for completing this task: "${title}". 
  Keep it concise, friendly, and motivating.`;

  const result = await model.generateContent(prompt);
  return result.response.text();
}

// Unified Chat + Tips route
router.post("/", async (req, res) => {
  try {
    // Lazy initialization of the Gemini model
    if (!model) {
      if (!process.env.GEMINI_API_KEY) {
        console.error("❌ GEMINI_API_KEY is missing!");
        return res.status(500).json({ reply: "Server misconfigured: missing API key." });
      }
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      console.log("✅ Gemini model initialized");
    }

    console.log("📩 Incoming body:", req.body);

    const { message, title } = req.body;
    let reply;

    if (title) {
      // If frontend sends a task title → return tips
      reply = await getTipsForTask(title);
    } else if (message) {
      // If frontend sends normal chat
      const result = await model.generateContent(message);
      reply = result.response.text();
    } else {
      reply = "Please provide either a message or a task title.";
    }

    res.json({ reply });
  } catch (err) {
    console.error("❌ Chat route error:", err);
    res.status(500).json({ reply: "Error processing request" });
  }
});
async function generateWithRetry(prompt, retries = 3, delayMs = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (err) {
      if (err.status === 503 && i < retries - 1) {
        console.warn(`⚠️ Gemini overloaded. Retry ${i + 1}/${retries} in ${delayMs}ms`);
        await new Promise(res => setTimeout(res, delayMs));
      } else {
        throw err;
      }
    }
  }
}


export default router;
