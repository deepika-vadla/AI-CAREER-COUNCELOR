import React, { useEffect, useState } from "react";
import axios from "axios";

const LearnRecommendedSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSkills = async () => {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        setError("Please log in and set your career goals first.");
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

        // Fetch AI recommendation based on user's career goal
        const aiRes = await axios.post("http://localhost:5000/api/chat/ai", {
          message: `Suggest top 5 recommended skills for a person with career goal: ${userInput.careerGoals}`
        });

        setSkills(aiRes.data.resources || []);
      } catch (err) {
        console.error("Failed to fetch recommended skills:", err);
        setError("Failed to fetch recommended skills.");
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading skills...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Recommended Skills</h2>
      <ul className="list-disc pl-6 space-y-2 text-blue-700">
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default LearnRecommendedSkills;
