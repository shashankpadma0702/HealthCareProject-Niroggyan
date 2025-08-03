import React from "react";

type DoctorProps = {
  name: string;
  specialization: string;
  image: string;
  availability: string;
};

const DoctorCard: React.FC<DoctorProps> = ({
  name,
  specialization,
  image,
  availability,
}) => {
  const badgeColor =
    availability === "Available Today"
      ? "bg-green-100 text-green-700"
      : availability === "Fully Booked"
      ? "bg-red-100 text-red-700"
      : "bg-yellow-100 text-yellow-700";

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg p-6 text-center transition">
      <img
        src={image}
        alt={name}
        className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-blue-100"
      />
      <h2 className="text-lg font-semibold mt-4">{name}</h2>
      <p className="text-sm text-gray-500">{specialization}</p>
      <span
        className={`mt-2 inline-block px-3 py-1 rounded-full text-xs font-semibold ${badgeColor}`}
      >
        {availability}
      </span>
    </div>
  );
};

export default DoctorCard;
