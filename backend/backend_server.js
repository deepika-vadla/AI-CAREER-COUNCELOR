import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import routesAuth from "./routesauth.js";
import routesUserData from "./routesuserdata.js";
import backendAI from "./backendai.js"; // AI routes

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- Check OpenAI API key ---
if (!process.env.OPENAI_API_KEY) {
  console.error("❌ Missing OPENAI_API_KEY in .env file");
} else {
  console.log("✅ OpenAI API key loaded");
}

// --- Routes ---
app.use("/api/chat", backendAI);       // AI requests
app.use("/api/auth", routesAuth);      // Login/Signup
app.use("/api/data", routesUserData);  // User data

// --- Root route ---
app.get("/", (req, res) => res.send("Backend server is running."));

// --- MongoDB Connection + Start Server ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected successfully");

    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });