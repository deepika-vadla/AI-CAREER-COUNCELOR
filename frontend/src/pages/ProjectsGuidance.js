import React, { useEffect, useState } from "react";
import axios from "axios";

const ProjectsGuidance = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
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
          message: `Suggest top 5 projects for someone with career goal: ${userInput.careerGoals}`
        });

        setProjects(aiRes.data.resources || []);
      } catch (err) {
        console.error("Failed to fetch project guidance:", err);
        setError("Failed to fetch project guidance.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading projects...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Project Guidance</h2>
      <ul className="list-disc pl-6 space-y-2 text-blue-700">
        {projects.map((project, index) => (
          <li key={index}>{project}</li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectsGuidance;
