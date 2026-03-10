import React from "react";
import { useNavigate } from "react-router-dom";

function ReviewPage({ formData }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg space-y-4">
        <h2 className="text-2xl font-bold text-black">Review Your Information</h2>

        <div className="space-y-1 text-gray-800">
          <p><b>Name:</b> {formData.name}</p>
          <p><b>Email:</b> {formData.email}</p>
          <p><b>Phone:</b> {formData.phone}</p>
          <p><b>Organization:</b> {formData.organization}</p>
          <p><b>Ticket:</b> {formData.ticket}</p>
          <p><b>Dietary Requirements:</b> {formData.diet}</p>
          <p><b>Notes:</b> {formData.notes}</p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/register")}
            className="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300"
          >
            Edit
          </button>
          <button
            onClick={() => navigate("/confirm")}
            className="bg-slate-800 text-white px-4 py-2 rounded hover:bg-slate-700"
          >
            Confirm Registration
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReviewPage;