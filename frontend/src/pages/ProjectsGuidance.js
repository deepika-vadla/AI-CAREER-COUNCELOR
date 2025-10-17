import React, { useState } from "react";
import { getAIRecommendation } from "../ai";

const ProjectGuidance = () => {
  const [projects, setProjects] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    const prompt = "Suggest 5 project ideas for a Fullstack AI developer.";
    const result = await getAIRecommendation(prompt);
    setProjects(result);
    setLoading(false);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Project Guidance</h2>

      <button
        onClick={fetchProjects}
        className="mb-4 px-6 py-2 bg-green-400 text-white rounded-lg shadow-md hover:bg-green-500"
      >
        Get AI Recommendation
      </button>

      {loading ? (
        <p className="text-center text-gray-500">Loading recommendations...</p>
      ) : (
        projects && (
          <div className="text-center text-gray-700 whitespace-pre-line">
            <h3 className="font-semibold mb-2">Advice:</h3>
            <p>{projects.advice}</p>

            {projects.resources && projects.resources.length > 0 && (
              <>
                <h4 className="font-semibold mt-4">Resources:</h4>
                <ul className="list-disc list-inside text-blue-600">
                  {projects.resources.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )
      )}
    </div>
  );
};

export default ProjectGuidance;
