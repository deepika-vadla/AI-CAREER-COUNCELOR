import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserInputForm = () => {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [formData, setFormData] = useState({
    name: "",
    education: "",
    experience: "",
    skills: "",
    careerGoals: "",
    interests: "",
  });

  // ✅ Fetch existing education & experience to pre-fill
  useEffect(() => {
    if (!userId) return;

    const fetchUserData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/data/dashboard/${userId}`);
        const data = res.data.userInput;
        if (data) {
          setFormData((prev) => ({
            ...prev,
            education: data.education || "",
            experience: data.experience || "",
          }));
        }
      } catch (err) {
        console.error("Failed to fetch user data:", err);
      }
    };

    fetchUserData();
  }, [userId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!userId) return alert("User not found!");

      const res = await axios.post("http://localhost:5000/api/data/userinput", {
        userId,
        ...formData,
      });

      alert(res.data.message || "User input saved successfully");
      navigate("/dashboard", { state: { userId } });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Failed to save user input");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="relative bg-white rounded-3xl shadow-2xl p-10 w-full max-w-lg overflow-hidden">
        <div className="absolute -top-16 -left-16 w-64 h-64 bg-purple-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-pink-200 rounded-full opacity-30 animate-pulse"></div>

        <h2 className="text-3xl font-bold text-center text-gray-700 mb-8">
          User Input Form
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label className="block mb-2 font-semibold text-gray-600">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
              required
            />
          </div>

          {/* Education */}
          <div>
            <label className="block mb-2 font-semibold text-gray-600">Education</label>
            <select
              name="education"
              value={formData.education}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300"
              required
            >
              <option value="" disabled>Select your education</option>
              <option value="High School">High School</option>
              <option value="Bachelor's Degree">Bachelor's Degree</option>
              <option value="Master's Degree">Master's Degree</option>
              <option value="PhD">PhD</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Experience */}
          <div>
            <label className="block mb-2 font-semibold text-gray-600">Experience</label>
            <select
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-300"
              required
            >
              <option value="" disabled>Select experience level</option>
              <option value="Fresher">Fresher</option>
              <option value="1-2 Years">1-2 Years</option>
              <option value="3-5 Years">3-5 Years</option>
              <option value="5+ Years">5+ Years</option>
            </select>
          </div>

          {/* Skills */}
          <div>
            <label className="block mb-2 font-semibold text-gray-600">Skills</label>
            <textarea
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Enter your skills"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              rows={1}
              required
            />
          </div>

          {/* Career Goals */}
          <div>
            <label className="block mb-2 font-semibold text-gray-600">Career Goals</label>
            <textarea
              name="careerGoals"
              value={formData.careerGoals}
              onChange={handleChange}
              placeholder="Enter your career goals"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-300"
              rows={1}
              required
            />
          </div>

          {/* Interests */}
          <div>
            <label className="block mb-2 font-semibold text-gray-600">Interests</label>
            <textarea
              name="interests"
              value={formData.interests}
              onChange={handleChange}
              placeholder="Enter your interests"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-300"
              rows={1}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-purple-400 text-white p-3 rounded-lg font-semibold hover:bg-purple-500 transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserInputForm;
