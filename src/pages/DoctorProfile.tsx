import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doctors } from "../data/doctors";
import { Doctor } from "../types/Doctor";

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const doctor = doctors.find((doc) => String(doc.id) === id) as Doctor;

  if (!doctor) return <div className="text-center mt-10">Doctor not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-8 flex flex-col md:flex-row gap-6">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-40 h-40 rounded-full object-cover border-4 border-blue-200 mx-auto md:mx-0"
        />
        <div>
          <h2 className="text-2xl font-bold">{doctor.name}</h2>
          <p className="text-gray-600 mb-2">{doctor.specialization}</p>
          <p className="mb-1">
            <strong>Availability:</strong>{" "}
            <span className="inline-block bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
              {doctor.availability}
            </span>
          </p>
          <p className="text-sm mt-4 text-gray-700">
            {doctor.bio ||
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. This is placeholder text."}
          </p>
          <button
            className="mt-6 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded shadow"
            onClick={() => navigate("/book", { state: doctor })}
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
