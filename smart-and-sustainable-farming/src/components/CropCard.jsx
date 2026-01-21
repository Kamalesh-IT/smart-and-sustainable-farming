import React from 'react';
import { Link } from 'react-router-dom';

const CropCard = ({ crop, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group"
    >
      <div className="p-6 text-center">
        <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
          {crop.icon}
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{crop.name}</h3>
        <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm mb-3">
          {crop.category}
        </span>
        {crop.description && (
          <p className="text-gray-600 text-sm mb-3">{crop.description}</p>
        )}
        <p className="mt-4 text-primary-600 font-medium">Click to learn more →</p>
      </div>
    </div>
  );
};

export default CropCard;
