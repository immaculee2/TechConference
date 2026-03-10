import React from "react";
import { useEffect, useState } from "react";

function Registrations() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("registrations")) || [];
    setUsers(data);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h2 className="text-2xl font-bold text-black mb-4">All Registrations</h2>
      {users.length === 0 && <p className="text-gray-700">No registrations yet.</p>}

      <div className="space-y-4">
        {users.map((user, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded shadow border border-gray-200"
          >
            <p><b>Name:</b> {user.name}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Phone:</b> {user.phone}</p>
            <p><b>Organization:</b> {user.organization}</p>
            <p><b>Ticket:</b> {user.ticket}</p>
            <p><b>Diet:</b> {user.diet}</p>
            <p><b>Notes:</b> {user.notes}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Registrations;