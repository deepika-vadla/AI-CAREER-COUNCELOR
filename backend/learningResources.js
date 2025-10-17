// learningResources.js
import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const getLearningResources = async (req, res) => {
  try {
    const { goal } = req.body;

    if (!goal || goal.trim() === "") {
      return res.status(400).json({ message: "Goal is required" });
    }

    const prompt = `
You are an AI career counselor. Based on the goal "${goal}", suggest:
1. 4 recommended learning resources (videos, books, websites, or courses)
2. 3 important skills to learn
3. 2 beginner projects to practice.

Format the response strictly in JSON like this:
{
  "resources": [
    {"topic": "string", "type": "string", "link": "string"}
  ],
  "skills": ["string", "string", "string"],
  "projects": ["string", "string"]
}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    const content = response.choices[0].message.content;

    console.log("AI raw response:", content); // debug

    let result;
    try {
      result = JSON.parse(content);
    } catch (err) {
      console.error("Failed to parse AI JSON:", err);
      result = { resources: [], skills: [], projects: [], raw: content };
    }

    res.status(200).json(result);
  } catch (err) {
    console.error("AI error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export { getLearningResources };
