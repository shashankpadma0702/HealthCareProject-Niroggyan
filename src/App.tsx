import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import DoctorCard from "./components/DoctorCard";
import { doctors } from "./data/doctors";
import DoctorProfile from "./pages/DoctorProfile";
import BookAppointment from "./pages/BookAppointment";

function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-2xl font-bold mb-6 text-center">
              Healthcare Appointment Booking
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {doctors.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => navigate(`/doctor/${doc.id}`)}
                  className="cursor-pointer"
                >
                  <DoctorCard
                    name={doc.name}
                    specialization={doc.specialization}
                    image={doc.image}
                    availability={doc.availability}
                  />
                </div>
              ))}
            </div>
          </div>
        }
      />
      <Route path="/doctor/:id" element={<DoctorProfile />} />
      <Route path="/book" element={<BookAppointment />} />
    </Routes>
  );
}

export default App;