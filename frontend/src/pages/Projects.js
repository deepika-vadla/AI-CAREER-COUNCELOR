import React from "react";

export default function Projects() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 font-[Poppins]">
      <h1 className="text-4xl font-bold text-pink-600 mb-6">Project Ideas</h1>
      <ul className="space-y-3 text-gray-700">
        <li>Project 1: Build a personal website</li>
        <li>Project 2: Data analysis on open datasets</li>
        <li>Project 3: AI chatbot using Python</li>
        <li>Project 4: React dashboard for skill tracking</li>
      </ul>
    </div>
  );
}
