import express from "express";
const router = express.Router();

// Example data for different goals
const guidanceData = {
  "Java Developer": {
    recommendedSkills: ["Spring Boot", "Hibernate", "React", "SQL"],
    resources: [
      "https://www.udemy.com/course/java-full-stack/",
      "https://www.geeksforgeeks.org/java/"
    ],
    projects: ["Banking App", "E-commerce Website", "Inventory Management System"],
    apply: [
      "https://www.indeed.com/q-Java-Developer-jobs.html",
      "https://www.linkedin.com/jobs/java-developer-jobs/"
    ]
  },
  "Python Developer": {
    recommendedSkills: ["Django", "Flask", "Pandas", "NumPy"],
    resources: [
      "https://www.udemy.com/course/python-for-beginners/",
      "https://www.coursera.org/specializations/python"
    ],
    projects: ["Data Analysis Project", "Web App with Flask", "Automation Scripts"],
    apply: [
      "https://www.indeed.com/q-Python-Developer-jobs.html",
      "https://www.linkedin.com/jobs/python-developer-jobs/"
    ]
  }
};

router.post("/", (req, res) => {
  const { goal } = req.body;
  const guidance = guidanceData[goal] || {
    recommendedSkills: ["Skill 1", "Skill 2"],
    resources: ["https://google.com"],
    projects: ["Sample Project 1", "Sample Project 2"],
    apply: ["https://indeed.com"]
  };
  res.json(guidance);
});

export default router;
