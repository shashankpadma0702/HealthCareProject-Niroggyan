import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const BookAppointment: React.FC = () => {
  const navigate = useNavigate();
  const { state: doctor } = useLocation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    datetime: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate("/"), 2500);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Book Appointment</h2>
        {doctor && (
          <div className="text-center mb-4">
            <p className="font-semibold">{doctor.name}</p>
            <p className="text-sm text-gray-500">{doctor.specialization}</p>
          </div>
        )}
        {submitted ? (
          <div className="text-green-600 text-center font-medium text-lg">
            ✅ Appointment booked successfully!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="datetime-local"
              name="datetime"
              value={formData.datetime}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
            >
              Confirm Appointment
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookAppointment;
