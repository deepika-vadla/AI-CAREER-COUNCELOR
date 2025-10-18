import React, { useEffect, useState } from "react";
import axios from "axios";

const ApplyGuidance = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        setError("Please log in and set your career goal first.");
        setLoading(false);
        return;
      }

      try {
        // Fetch user career goals
        const res = await axios.get(`http://localhost:5000/api/data/dashboard/${userId}`);
        const userInput = res.data.userInput;

        if (!userInput || !userInput.careerGoals) {
          setError("Please set your career goal first.");
          setLoading(false);
          return;
        }

        // Fetch AI guidance for applications
        const aiRes = await axios.post("http://localhost:5000/api/chat/ai", {
          message: `Provide job/application guidance for someone with career goal: ${userInput.careerGoals}`
        });

        setApplications(aiRes.data.resources || []);
      } catch (err) {
        console.error("Failed to fetch application guidance:", err);
        setError("Failed to fetch application guidance.");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading guidance...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Job/Application Guidance</h2>
      <ul className="space-y-4">
        {applications.map((app, index) => (
          <li key={index} className="p-4 bg-white rounded-lg shadow-md">
            <p className="text-gray-700">{app}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ApplyGuidance;
