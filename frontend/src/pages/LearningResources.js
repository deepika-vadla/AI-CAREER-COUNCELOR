import React, { useState } from "react";
import { getAIRecommendation } from "../ai";

const LearningResources = () => {
  const [resources, setResources] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchResources = async () => {
    setLoading(true);
    const prompt = "Suggest top 5 learning resources for a Fullstack AI developer.";
    const result = await getAIRecommendation(prompt);
    setResources(result);
    setLoading(false);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Learning Resources</h2>
      <button
        onClick={fetchResources}
        className="mb-4 px-6 py-2 bg-blue-400 text-white rounded-lg shadow-md hover:bg-blue-500"
      >
        Get AI Recommendation
      </button>
      {loading ? (
        <p className="text-center text-gray-500">Loading recommendations...</p>
      ) : (
        <p className="text-center text-gray-700 whitespace-pre-line">{resources}</p>
      )}
    </div>
  );
};

export default LearningResources;
