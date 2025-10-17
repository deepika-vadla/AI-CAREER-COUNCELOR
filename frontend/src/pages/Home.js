import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      fontFamily: "Arial, sans-serif",
      background: "linear-gradient(135deg, #fef9ef, #e0f7fa)", // pastel gradient
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Background circles design */}
      <div style={{
        position: "absolute",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "rgba(255, 183, 197, 0.3)",
        top: "-100px",
        left: "-100px",
        zIndex: 0
      }} />
      <div style={{
        position: "absolute",
        width: "500px",
        height: "500px",
        borderRadius: "50%",
        background: "rgba(128, 222, 234, 0.3)",
        bottom: "-150px",
        right: "-150px",
        zIndex: 0
      }} />

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <h1 style={{ fontSize: "50px", color: "#00796b", marginBottom: "20px" }}>
          Welcome to AI Career-Counselor
        </h1>
        <p style={{ fontSize: "20px", color: "#004d40", marginBottom: "40px", maxWidth: "600px" }}>
          "Empowering your career path with AI-driven guidance, projects, and skills development."
        </p>
        <button
          onClick={() => navigate("/loginsignup")}
          style={{
            padding: "15px 40px",
            fontSize: "18px",
            borderRadius: "12px",
            border: "none",
            backgroundColor: "#26a69a",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Home;
