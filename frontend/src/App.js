import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import LoginSignup from "./pages/LoginSignup";
import UserInputForm from "./pages/UserInputForm";
import Dashboard from "./pages/Dashboard";
import LearnRecommendedSkills from "./pages/LearnRecommendedSkills";
import LearningResources from "./pages/LearningResources";
import ProjectGuidance from "./pages/ProjectsGuidance";
import ApplyGuidance from "./pages/ApplyGuidance";

// AI utility (named export) - no default import needed
import { getAIRecommendation } from "./ai";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/loginsignup" element={<LoginSignup />} />
        <Route path="/userinput" element={<UserInputForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/learnrecommendedskills" element={<LearnRecommendedSkills />} />
        <Route path="/learningresources" element={<LearningResources />} />
        <Route path="/projectguidance" element={<ProjectGuidance />} />
        <Route path="/applyguidance" element={<ApplyGuidance />} />
      </Routes>
    </Router>
  );
}

export default App;
