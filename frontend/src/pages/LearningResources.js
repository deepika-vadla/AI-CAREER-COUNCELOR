import React, { useEffect, useState } from "react";
import axios from "axios";

const LearningResources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResources = async () => {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        setError("Please log in and set your career goal first.");
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`http://localhost:5000/api/data/dashboard/${userId}`);
        const userInput = res.data.userInput;

        if (!userInput || !userInput.careerGoals) {
          setError("Please set your career goal first.");
          setLoading(false);
          return;
        }

        const aiRes = await axios.post("http://localhost:5000/api/chat/ai", {
          message: `Suggest top 5 learning resources for someone with career goal: ${userInput.careerGoals}`
        });

        setResources(aiRes.data.resources || []);
      } catch (err) {
        console.error("Failed to fetch learning resources:", err);
        setError("Failed to fetch learning resources.");
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading resources...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Learning Resources</h2>
      <ul className="list-disc pl-6 space-y-2 text-blue-700">
        {resources.map((res, index) => (
          <li key={index}>
            <a href={res} target="_blank" rel="noopener noreferrer">{res}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LearningResources;
