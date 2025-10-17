import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const userId = location.state?.userId || localStorage.getItem("userId");

  const [userInput, setUserInput] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch user input dynamically
  useEffect(() => {
    const fetchDashboard = async () => {
      if (!userId) return;
      try {
        const res = await axios.get(`http://localhost:5000/api/data/dashboard/${userId}`);
        setUserInput(res.data.userInput || null);

      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [userId]);

  if (!userId) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <p>User not found. Please log in.</p>
        <button onClick={() => navigate("/login")}>Go to Login</button>
      </div>
    );
  }

  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading your dashboard...</p>;

  const buttonStyle = {
    margin: "10px",
    padding: "14px 28px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(90deg, #9b5de5, #f15bb5, #fee440)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "50px 20px",
        background: "linear-gradient(135deg, #fff0f6, #ffe8cc)",
        fontFamily: "'Arial', sans-serif",
      }}
    >
      <h1 style={{ fontSize: "48px", color: "#9b5de5", marginBottom: "10px", textAlign: "center" }}>
        Welcome to AI Career Counselor
      </h1>

      <p style={{ fontSize: "18px", color: "#4b3f72", fontStyle: "italic", marginBottom: "40px", textAlign: "center", maxWidth: "700px" }}>
        "Your skills shape your future, and your career goal defines your path."
      </p>

      {/* Skills & Career Goal */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px", marginBottom: "50px" }}>
        <div style={{ background: "#ffe4f3", padding: "20px 30px", borderRadius: "20px", minWidth: "200px", textAlign: "center", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#f15bb5", marginBottom: "10px" }}>Skills You Know</h3>
          <p style={{ color: "#333" }}>{userInput?.skills || "Not provided yet"}</p>
        </div>

        <div style={{ background: "#e0f7fa", padding: "20px 30px", borderRadius: "20px", minWidth: "200px", textAlign: "center", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#26a69a", marginBottom: "10px" }}>Career Goal</h3>
          <p style={{ color: "#333" }}>{userInput?.careerGoals || "Not provided yet"}</p>
        </div>
      </div>

      {/* Education & Experience */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px", marginBottom: "50px" }}>
        <div style={{ background: "#fff3e0", padding: "20px 30px", borderRadius: "20px", minWidth: "200px", textAlign: "center", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#fb8c00", marginBottom: "10px" }}>Education</h3>
          <p style={{ color: "#333" }}>{userInput?.education || "Not provided yet"}</p>
        </div>

        <div style={{ background: "#e8f5e9", padding: "20px 30px", borderRadius: "20px", minWidth: "200px", textAlign: "center", boxShadow: "0 5px 15px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#43a047", marginBottom: "10px" }}>Experience</h3>
          <p style={{ color: "#333" }}>{userInput?.experience || "Not provided yet"}</p>
        </div>
      </div>

      {/* Interests */}
      <div style={{ background: "#f3e5f5", padding: "20px 30px", borderRadius: "20px", minWidth: "200px", textAlign: "center", boxShadow: "0 5px 15px rgba(0,0,0,0.1)", marginBottom: "50px" }}>
        <h3 style={{ color: "#8e24aa", marginBottom: "10px" }}>Interests</h3>
        <p style={{ color: "#333" }}>{userInput?.interests || "Not provided yet"}</p>
      </div>

      {/* Navigation buttons */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        <button style={buttonStyle} onClick={() => navigate("/learnrecommendedskills")}>Learn Recommended Skills</button>
        <button style={buttonStyle} onClick={() => navigate("/learningresources")}>Learning Resources</button>
        <button style={buttonStyle} onClick={() => navigate("/projectguidance")}>Project Guidance</button>
        <button style={buttonStyle} onClick={() => navigate("/applyguidance")}>Job Apply Guidance</button>
      </div>
    </div>
  );
}
