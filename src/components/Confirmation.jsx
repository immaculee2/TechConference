import React from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Confirmation({ formData }) {
  const navigate = useNavigate();

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("registrations")) || [];
    existing.push(formData);
    localStorage.setItem("registrations", JSON.stringify(existing));
  }, [formData]);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-lg p-8 text-center w-full max-w-md">
        <h2 className="text-2xl font-bold text-black mb-4">Registration Successful!</h2>
        <p className="text-gray-700 mb-6">Thank you for registering. Your seat has been reserved.</p>
        <button
          onClick={() => navigate("/")}
          className="bg-slate-800 text-white px-6 py-2 rounded hover:bg-slate-700"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Confirmation;