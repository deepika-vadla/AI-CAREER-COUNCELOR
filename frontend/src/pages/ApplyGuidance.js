import React, { useState } from "react";
import { getAIRecommendation } from "../ai";

const ApplyGuidance = () => {
  const [jobs, setJobs] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchJobs = async () => {
    setLoading(true);
    const prompt = "Suggest 5 job application tips for a Fullstack AI developer.";
    const result = await getAIRecommendation(prompt);
    setJobs(result);
    setLoading(false);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Job Application Guidance</h2>
      <button
        onClick={fetchJobs}
        className="mb-4 px-6 py-2 bg-pink-400 text-white rounded-lg shadow-md hover:bg-pink-500"
      >
        Get AI Recommendation
      </button>
      {loading ? (
        <p className="text-center text-gray-500">Loading recommendations...</p>
      ) : (
        <p className="text-center text-gray-700 whitespace-pre-line">{jobs}</p>
      )}
    </div>
  );
};

export default ApplyGuidance;
