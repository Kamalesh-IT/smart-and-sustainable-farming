import React, { useState } from 'react';
import VideoCard from '../components/VideoCard';

const Tutorials = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const tutorials = [
    {
      id: 1,
      title: 'How to Set Up Drip Irrigation System',
      description: 'Complete step-by-step guide to install drip irrigation in your field',
      category: 'Irrigation',
      duration: '15:30',
      views: '25K',
      date: '2 weeks ago',
      difficulty: 'Beginner'
    },
    {
      id: 2,
      title: 'Organic Composting at Home',
      description: 'Learn to make nutrient-rich compost from kitchen and farm waste',
      category: 'Organic Farming',
      duration: '12:45',
      views: '18K',
      date: '1 month ago',
      difficulty: 'Beginner'
    },
    {
      id: 3,
      title: 'Soil Testing and Analysis',
      description: 'How to collect soil samples and interpret test results',
      category: 'Soil Management',
      duration: '10:20',
      views: '15K',
      date: '3 weeks ago',
      difficulty: 'Intermediate'
    },
    {
      id: 4,
      title: 'Pest Identification Guide',
      description: 'Identify common pests and their control methods',
      category: 'Pest Control',
      duration: '18:15',
      views: '22K',
      date: '1 week ago',
      difficulty: 'Beginner'
    },
    {
      id: 5,
      title: 'Using Agricultural Drones',
      description: 'Complete guide to operating drones for crop monitoring',
      category: 'Technology',
      duration: '20:00',
      views: '30K',
      date: '2 days ago',
      difficulty: 'Advanced'
    },
    {
      id: 6,
      title: 'Crop Rotation Planning',
      description: 'Plan effective crop rotation for better yields',
      category: 'Best Practices',
      duration: '14:30',
      views: '12K',
      date: '1 month ago',
      difficulty: 'Intermediate'
    },
    {
      id: 7,
      title: 'Vermicompost Production',
      description: 'Set up and maintain a vermicompost unit',
      category: 'Organic Farming',
      duration: '16:45',
      views: '20K',
      date: '2 weeks ago',
      difficulty: 'Beginner'
    },
    {
      id: 8,
      title: 'Smart Sensor Installation',
      description: 'Install and configure IoT sensors in your farm',
      category: 'Technology',
      duration: '22:10',
      views: '28K',
      date: '5 days ago',
      difficulty: 'Advanced'
    },
    {
      id: 9,
      title: 'Greenhouse Farming Basics',
      description: 'Start your own greenhouse for year-round farming',
      category: 'Advanced Farming',
      duration: '25:00',
      views: '35K',
      date: '1 week ago',
      difficulty: 'Intermediate'
    }
  ];

  const categories = ['All', ...new Set(tutorials.map(t => t.category))];
  const filteredTutorials = selectedCategory === 'All'
    ? tutorials
    : tutorials.filter(t => t.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🎓 Video Tutorials</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Learn farming techniques through step-by-step video guides
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-primary-50 shadow-sm'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutorials.map((tutorial) => (
            <VideoCard key={tutorial.id} video={tutorial} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tutorials;
