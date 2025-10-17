import React, { useEffect, useState } from "react";

const LearnRecommendedSkills = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/learn")
      .then((res) => res.json())
      .then((data) => setSkills(data))
      .catch((err) => console.error("Error fetching learn recommendations:", err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Recommended Skills to Learn</h2>
      {skills.length > 0 ? (
        <ul className="space-y-3">
          {skills.map((item, index) => (
            <li key={index} className="p-4 bg-white rounded-lg shadow-md">
              <strong>{item.skill}</strong> — <em>{item.level}</em>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500">Loading recommendations...</p>
      )}
    </div>
  );
};

export default LearnRecommendedSkills;
