import mongoose from "mongoose";

const userInputSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  careerGoals: { type: String, required: true },
  skills: { type: String, required: true },
  interests: { type: String, required: true },
  education: { type: String, default: "" }, // new field
  experience: { type: String, default: "" }, // new field
}, { timestamps: true });

export default mongoose.model("UserInput", userInputSchema);
