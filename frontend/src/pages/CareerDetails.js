import React from "react";
import { useParams } from "react-router-dom";

export default function CareerDetails() {
  const { careerName } = useParams();
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 font-[Poppins]">
      <div className="p-8 bg-white rounded-3xl shadow-xl w-[90%] max-w-xl">
        <h1 className="text-3xl font-bold text-pink-600 mb-4">{careerName}</h1>
        <p>Here is detailed guidance about {careerName}: roles, growth, skills required, and resources.</p>
      </div>
    </div>
  );
}
