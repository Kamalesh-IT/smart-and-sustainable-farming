import React from 'react';

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6">
      <div className="flex items-center mb-4">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-3xl mr-4">
          {testimonial.avatar || '👨‍🌾'}
        </div>
        <div>
          <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
          <p className="text-sm text-gray-600">{testimonial.location}</p>
          <div className="flex items-center mt-1">
            {[...Array(testimonial.rating || 5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-sm">⭐</span>
            ))}
          </div>
        </div>
      </div>
      <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
      {testimonial.achievement && (
        <div className="bg-primary-50 rounded-lg p-3">
          <p className="text-sm text-primary-900 font-semibold">
            🎯 Achievement: {testimonial.achievement}
          </p>
        </div>
      )}
    </div>
  );
};

export default TestimonialCard;
