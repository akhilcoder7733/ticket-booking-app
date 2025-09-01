import React from "react";
import { Building2, MapPin, Star } from "lucide-react";

const TheaterCard = ({ name, location, distance, facilities, rating, reviews }) => {
  // Define colors for facilities (optional enhancement)
  const facilityColors = {
    IMAX: "bg-red-600 text-white",
    "4DX": "bg-green-600 text-white",
    "3D": "bg-blue-600 text-white",
    VIP: "bg-purple-600 text-white",
    Premium: "bg-orange-600 text-white",
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Header: Name + Location + Distance */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <Building2 className="text-red-600 dark:text-red-500 w-6 h-6 mr-3" />
          <div>
            <h3 className="font-bold text-lg text-gray-800 dark:text-white">
              {name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {location}
            </p>
          </div>
        </div>
        <div className="flex items-center text-gray-600 dark:text-gray-400 text-sm">
          <MapPin className="w-4 h-4 mr-1" />
          {distance}
        </div>
      </div>

      {/* Facilities */}
      <div className="mb-3 flex flex-wrap gap-2">
        {facilities.map((f, i) => (
          <span
            key={i}
            className={`px-2 py-1 rounded text-xs font-medium ${
              facilityColors[f] || "bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white"
            }`}
          >
            {f}
          </span>
        ))}
      </div>

      {/* Rating */}
      <div className="flex items-center text-sm text-gray-700 dark:text-gray-300 mb-4">
        <Star className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" />
        <span className="mr-2">{rating}</span>
        <span>{reviews}</span>
      </div>

      {/* Action Button */}
      <button
        className="w-full py-2.5 rounded-lg font-semibold text-sm 
          bg-red-600 hover:bg-red-700 text-white shadow-md 
          hover:shadow-lg hover:scale-[1.02] transition-all"
      >
        View Shows
      </button>
    </div>
  );
};

export default TheaterCard;
