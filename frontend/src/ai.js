import React, { useState } from "react";
import axios from "axios";

// --- Named export function to fetch AI response ---
export const getAIRecommendation = async (message) => {
  try {
    const res = await axios.post("http://localhost:5000/api/chat/api/ai", { message });
    return res.data; // { advice, resources }
  } catch (err) {
    console.error("Error fetching AI recommendation:", err);
    return { advice: "Error occurred", resources: [] };
  }
};

// --- Default export React component ---
const AIResponse = () => {
  const [userInput, setUserInput] = useState("");
  const [aiResponse, setAIResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const response = await getAIRecommendation(userInput);
    setAIResponse(response);

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h2>Ask AI for Career Advice</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Enter your query"
          style={{ width: "80%", padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 12px" }}>
          Submit
        </button>
      </form>

      {loading && <p>Loading...</p>}

      {aiResponse && (
        <div style={{ marginTop: "20px" }}>
          <h3>Advice:</h3>
          <p>{aiResponse.advice}</p>

          {aiResponse.resources && aiResponse.resources.length > 0 && (
            <>
              <h4>Resources:</h4>
              <ul>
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
