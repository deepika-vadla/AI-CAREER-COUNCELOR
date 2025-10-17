import React from "react";
import { useNavigate } from "react-router-dom";

export default function SkillGuidance() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-yellow-50 font-[Poppins] p-6">
      <h1 className="text-3xl font-bold text-pink-600 mb-6">Strengthen Your Skills</h1>
      <p className="text-gray-700 mb-6 text-center max-w-2xl">
        To improve your existing skills, start with focused practice, tutorials, and small projects to reinforce your knowledge.
      </p>
      <button
        onClick={() => navigate("/dashboard")}
        className="px-6 py-2 bg-gradient-to-r from-pink-300 via-purple-200 to-yellow-200 rounded-xl font-semibold shadow hover:scale-105 hover:opacity-90 transition"
      >
        Back to Dashboard
      </button>
    </div>
  );
}
