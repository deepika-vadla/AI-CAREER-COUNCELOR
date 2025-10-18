import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import cors from "cors";

dotenv.config();

const router = express.Router();
router.use(cors());
router.use(express.json());

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// --- AI Route ---
router.post("/ai", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Message is required" });

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an AI career counselor that provides personalized, structured, and actionable career advice with relevant learning and resource links.",
        },
        { role: "user", content: message },
      ],
    });

    const aiText = completion.choices[0].message.content;

    // Split into advice & resource list
    const lines = aiText.split("\n").filter((line) => line.trim() !== "");
    const advice = lines[0] || "No advice available.";
    const resources = lines.slice(1);

    res.json({ advice, resources });
  } catch (error) {
    console.error("❌ OpenAI Error:", error.message);
    res.status(500).json({ advice: "Error fetching AI response.", resources: [] });
  }
});

export default router;
