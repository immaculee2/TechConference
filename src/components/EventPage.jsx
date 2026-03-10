import React from "react";
import { useNavigate } from "react-router-dom";

function EventPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col -center justify-center p-6">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-xl">
        <h1 className="text-4xl font-bold text-black mb-4">Tech Innovation Conference 2026</h1>
        <p className="text-gray-700 mb-1"><b>Date:</b> July 10, 2026</p>
        <p className="text-gray-700 mb-1"><b>Location:</b> Kigali Convention Center</p>
        <p className="text-gray-600 mb-6">
         <p className="text-gray-600 mb-6"></p> A conference bringing together developers,</p>
           <p className="text-gray-600 mb-6">designers, and entrepreneurs</p>     
          <p className="text-red-600 mb-6">to share ideas and learn about modern technology.</p>
        

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/register")}
            className="bg-slate-800 text-white px-4 py-2 rounded hover:bg-slate-700"
          >
            Register Now
          </button>

          <button
            onClick={() => navigate("/registrations")}
            className="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300"
          >
            View All Registrations
          </button>
        </div>
      </div>
    </div>
  );
}

export default EventPage;