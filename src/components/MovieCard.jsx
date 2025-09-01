import React from "react";

const MovieCard = ({ title, img, tag, tagColor, rating, genre }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-1">
      {/* Image + Tag */}
      <div className="relative">
        <img src={img} alt={title} className="w-full h-48 object-cover" />
        <div
          className={`absolute top-2 right-2 ${tagColor} text-white text-xs px-2 py-1 rounded`}
        >
          {tag}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 dark:text-white mb-1">
          {title}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <span className="text-yellow-400 mr-1">★</span>
          <span className="text-gray-700 dark:text-gray-300 text-sm">
            {rating}
          </span>
        </div>

        {/* Genre */}
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{genre}</p>

        {/* Button (theme-aware) */}
        <button
          className="w-full py-2.5 rounded-lg font-semibold text-sm 
    bg-gradient-to-r from-red-500 to-pink-500 text-white 
    shadow-md hover:shadow-lg hover:scale-[1.02] transition-all 
    dark:from-red-600 dark:to-pink-600"
        >
          Book Tickets
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
