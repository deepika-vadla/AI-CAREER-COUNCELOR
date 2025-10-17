const getProjectGuidance = async (req, res) => {
  try {
    const data = [
      {
        project: "Portfolio Website",
        description: "Build your personal portfolio using React.",
      },
      {
        project: "Todo App",
        description: "Create a full-stack Todo app using Node.js and MongoDB.",
      },
      {
        project: "Blog Platform",
        description: "Develop a blogging site using MERN stack.",
      },
      {
        project: "Career Recommendation Bot",
        description: "AI-based chatbot to suggest career paths.",
      },
    ];
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export { getProjectGuidance };
