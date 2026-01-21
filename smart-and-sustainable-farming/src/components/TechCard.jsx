import React from 'react';

const TechCard = ({ technology }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="p-6">
        <div className="text-6xl mb-4 text-center group-hover:scale-110 transition-transform">
          {technology.icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
          {technology.name}
        </h3>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
          {technology.description}
        </p>

        {technology.benefits && (
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 mb-2 text-sm">Key Benefits:</h4>
            <ul className="space-y-1">
              {technology.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start text-sm text-gray-600">
                  <span className="text-primary-500 mr-2 mt-0.5">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {technology.learnMore && (
          <a
            href={technology.learnMore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm group-hover:underline"
          >
            Learn More
            <svg
              className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
};

export default TechCard;
