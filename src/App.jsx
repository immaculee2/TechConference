import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import EventPage from "./components/EventPage";
import RegisterForm from "./components/RegisterForm";
import ReviewPage from "./components/ReviewPage";
import Confirmation from "./components/Confirmation";
import Registrations from "./components/Registrations";

function App() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    ticket: "",
    diet: "",
    notes: ""
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EventPage />} />
        <Route path="/register" element={<RegisterForm formData={formData} setFormData={setFormData} />} />
        <Route path="/review" element={<ReviewPage formData={formData} />} />
        <Route path="/confirm" element={<Confirmation formData={formData} />} />
        <Route path="/registrations" element={<Registrations />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;