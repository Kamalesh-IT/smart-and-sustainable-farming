import React from 'react';
import TestimonialCard from '../components/TestimonialCard';

const SuccessStories = () => {
  const stories = [
    {
      id: 1,
      name: 'Ramesh Kumar',
      avatar: '👨‍🌾',
      location: 'Punjab',
      rating: 5,
      quote: 'Switching to drip irrigation increased my yield by 35% while reducing water usage by 60%. My income has doubled in just 2 years!',
      achievement: 'Doubled income with smart irrigation',
      crop: 'Cotton',
      before: '₹2 lakh/year',
      after: '₹4.5 lakh/year',
      technology: 'Drip Irrigation + Soil Sensors'
    },
    {
      id: 2,
      name: 'Sunita Devi',
      avatar: '👩‍🌾',
      location: 'Maharashtra',
      rating: 5,
      quote: 'Organic farming seemed difficult at first, but with proper guidance, I now sell my produce at 40% premium prices. Customers love chemical-free vegetables!',
      achievement: '40% premium on organic produce',
      crop: 'Vegetables',
      before: '₹1.5 lakh/year',
      after: '₹3.2 lakh/year',
      technology: 'Organic Farming + Vermicompost'
    },
    {
      id: 3,
      name: 'Vijay Patel',
      avatar: '👨‍🌾',
      location: 'Gujarat',
      rating: 5,
      quote: 'Using drones for pest monitoring helped me detect problems early. I reduced pesticide use by 50% and saved thousands in costs.',
      achievement: '50% reduction in pesticide costs',
      crop: 'Cotton',
      before: '₹3 lakh/year',
      after: '₹4.8 lakh/year',
      technology: 'Agricultural Drones + IPM'
    },
    {
      id: 4,
      name: 'Lakshmi Reddy',
      avatar: '👩‍🌾',
      location: 'Andhra Pradesh',
      rating: 5,
      quote: 'Solar pumps eliminated my electricity bills completely. The government subsidy made it affordable, and now I have reliable irrigation year-round.',
      achievement: 'Zero electricity bills',
      crop: 'Rice',
      before: '₹2.5 lakh/year',
      after: '₹3.8 lakh/year',
      technology: 'Solar Pumps + Smart Irrigation'
    },
    {
      id: 5,
      name: 'Anil Singh',
      avatar: '👨‍🌾',
      location: 'Haryana',
      rating: 5,
      quote: 'Crop rotation and soil testing transformed my barren land into productive farmland. My wheat yield increased from 20 to 35 quintals per acre!',
      achievement: '75% increase in wheat yield',
      crop: 'Wheat',
      before: '₹1.8 lakh/year',
      after: '₹3.5 lakh/year',
      technology: 'Soil Management + Crop Rotation'
    },
    {
      id: 6,
      name: 'Kavita Sharma',
      avatar: '👩‍🌾',
      location: 'Rajasthan',
      rating: 5,
      quote: 'Greenhouse farming allowed me to grow tomatoes year-round. I now supply to supermarkets and earn consistently throughout the year.',
      achievement: 'Year-round income from greenhouse',
      crop: 'Tomatoes',
      before: '₹2 lakh/year',
      after: '₹6 lakh/year',
      technology: 'Greenhouse + Drip Irrigation'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🌟 Success Stories</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Real farmers, real results. Get inspired by farmers who transformed their lives with smart farming
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg shadow-xl p-12 text-white text-center mb-12">
          <div className="text-6xl mb-6">🏆</div>
          <h2 className="text-3xl font-bold mb-4">You Can Succeed Too!</h2>
          <p className="text-xl text-green-50 max-w-3xl mx-auto">
            These farmers started just like you. With the right knowledge and technology, they achieved remarkable success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {stories.map((story) => (
            <div key={story.id} className="bg-white rounded-lg shadow-lg p-8">
              <TestimonialCard testimonial={story} />
              <div className="mt-6 pt-6 border-t grid grid-cols-2 gap-4">
                <div className="bg-red-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">Before</p>
                  <p className="text-xl font-bold text-red-600">{story.before}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-gray-600 mb-1">After</p>
                  <p className="text-xl font-bold text-green-600">{story.after}</p>
                </div>
              </div>
              <div className="mt-4 bg-primary-50 rounded-lg p-4">
                <p className="text-sm font-semibold text-primary-900 mb-2">Technology Used:</p>
                <p className="text-sm text-primary-800">{story.technology}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Want to Share Your Success Story?</h3>
          <p className="text-gray-700 mb-6">
            Inspire other farmers by sharing your journey. Your story could help thousands of farmers!
          </p>
          <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
            Submit Your Story
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessStories;
