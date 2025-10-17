import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import cors from "cors";

dotenv.config();
const router = express.Router();
router.use(cors());
router.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/api/ai", async (req, res) => {
  const { message } = req.body;

  if (!message) return res.status(400).json({ error: "Message is required" });

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: `Provide career advice and resources for: ${message}`,
        },
      ],
    });

    const aiText = completion.choices[0].message.content;

    // Simple parsing: split by newline to separate advice and resources
    const lines = aiText.split("\n").filter((line) => line.trim() !== "");
    const advice = lines[0] || "No advice provided";
    const resources = lines.slice(1); // rest of the lines as resources

    res.json({ advice, resources });
  } catch (error) {
    console.error(error);
    res.status(500).json({ advice: "Error fetching AI response", resources: [] });
  }
});

export default router;
