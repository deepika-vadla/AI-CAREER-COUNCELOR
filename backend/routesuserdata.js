import express from "express";
import UserInput from "./modelDatauser.js";

const router = express.Router();

// Save or update user input
router.post("/userinput", async (req, res) => {
  try {
    const { userId, name, education, experience, careerGoals, skills, interests } = req.body;
    if (!userId || !name || !education || !experience)
      return res.status(400).json({ error: "Required fields missing" });

    let existing = await UserInput.findOne({ userId });
    if (existing) {
      Object.assign(existing, { name, education, experience, careerGoals, skills, interests });
      await existing.save();
      console.log("✅ User input updated:", existing);
      return res.status(200).json({ message: "User input updated successfully", userInputId: existing._id });
    }

    const input = new UserInput({ userId, name, education, experience, careerGoals, skills, interests });
    await input.save();
    console.log("✅ User input saved:", input);
    res.status(201).json({ message: "User input saved successfully", userInputId: input._id });
  } catch (err) {
    console.error("UserInput error:", err);
    res.status(500).json({ error: "Failed to save user input" });
  }
});

// Fetch user input for Dashboard
router.get("/dashboard/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const userInput = await UserInput.findOne({ userId }).lean(); // get plain object

    console.log("Fetching dashboard for:", userId, userInput);

    res.json({ userInput: userInput || null });
  } catch (err) {
    console.error("Dashboard fetch error:", err);
    res.status(500).json({ error: "Failed to fetch dashboard data" });
  }
});

export default router;
