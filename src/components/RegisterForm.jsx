import React from "react";
import { useNavigate } from "react-router-dom";

function RegisterForm({ formData, setFormData }) {
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/review");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-black mb-4">Event Registration</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
        />

        <input
          type="text"
          name="organization"
          placeholder="Organization / Institution"
          value={formData.organization}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
        />

        <label className="block text-gray-700 font-medium">Ticket Type:</label>
        <select
          name="ticket"
          value={formData.ticket}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
        >
          <option value="">Select Ticket</option>
          <option value="Standard">Standard</option>
          <option value="VIP">VIP</option>
          <option value="Student">Student</option>
        </select>

        <input
          type="text"
          name="diet"
          placeholder="Dietary Requirements"
          value={formData.diet}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
        />

        <textarea
          name="notes"
          placeholder="Additional Notes"
          value={formData.notes}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
        ></textarea>

        <button
          type="submit"
          className="bg-slate-800 text-white w-full py-2 rounded hover:bg-slate-700"
        >
          Continue
        </button>
      </form>
    </div>
  );
}

export default RegisterForm;