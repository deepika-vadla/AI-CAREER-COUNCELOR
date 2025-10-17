const getJobGuidance = async (req, res) => {
  try {
    const data = [
      {
        role: "Frontend Developer",
        description:
          "Focus on React, HTML, CSS, and responsive design to create modern UIs.",
      },
      {
        role: "Backend Developer",
        description:
          "Learn Node.js, Express, MongoDB, and REST APIs to manage data and logic.",
      },
      {
        role: "Fullstack Developer",
        description:
          "Master both frontend and backend skills to build complete applications.",
      },
      {
        role: "Java Developer",
        description:
          "Work on Spring Boot, SQL, and backend API development for enterprise apps.",
      },
    ];
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export { getJobGuidance };
