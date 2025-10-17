const getLearnRecommendations = async (req, res) => {
  try {
    const data = [
      { skill: "JavaScript", level: "Intermediate" },
      { skill: "React", level: "Beginner" },
      { skill: "Node.js", level: "Beginner" },
      { skill: "MongoDB", level: "Intermediate" },
    ];
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export { getLearnRecommendations };
