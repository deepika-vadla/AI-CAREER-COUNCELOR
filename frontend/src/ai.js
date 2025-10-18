import axios from "axios";
import React, { useState } from "react";

// --- Named export for use in Dashboard or other pages ---
export const getAIRecommendation = async (message) => {
  try {
    const res = await axios.post("http://localhost:5000/api/chat/ai", { message });
    return res.data; // Expected: { advice, resources }
  } catch (err) {
    console.error("❌ Error fetching AI recommendation:", err);
    return { advice: "Error occurred while getting recommendations.", resources: [] };
  }
};

// --- Default export: React component for AI chat ---
const AIResponse = () => {
  const [userInput, setUserInput] = useState("");
  const [aiResponse, setAIResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    setLoading(true);
    const response = await getAIRecommendation(userInput);
    setAIResponse(response);
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Ask AI for Career Advice</h2>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Enter your query..."
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Ask
        </button>
      </form>

      {loading && <p className="text-center text-gray-500">Loading...</p>}

      {aiResponse && (
        <div className="mt-4">
          <h3 className="font-semibold text-lg">Advice:</h3>
          <p className="text-gray-700 mb-3">{aiResponse.advice}</p>

          {aiResponse.resources && aiResponse.resources.length > 0 && (
            <>
              <h4 className="font-semibold">Recommended Resources:</h4>
              <ul className="list-disc pl-6 text-blue-700">
                {aiResponse.resources.map((link, index) => (
                  <li key={index}>
                    <a href={link} target="_blank" rel="noopener noreferrer">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default AIResponse;
