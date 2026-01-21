import React, { useState } from 'react';

const TrainingPrograms = () => {
  const [filter, setFilter] = useState('All');

  const programs = [
    {
      id: 1,
      title: 'Organic Farming Certification Course',
      type: 'Online',
      duration: '6 weeks',
      date: 'Nov 1-Dec 15, 2025',
      trainer: 'Dr. Rajesh Verma',
      location: 'Online (Zoom)',
      fee: 'Free',
      seats: '100',
      level: 'Beginner',
      description: 'Learn complete organic farming practices, certification process, and market linkages'
    },
    {
      id: 2,
      title: 'Drip Irrigation Installation Workshop',
      type: 'Offline',
      duration: '2 days',
      date: 'Oct 20-21, 2025',
      trainer: 'Eng. Suresh Patel',
      location: 'Krishi Vigyan Kendra, Punjab',
      fee: '₹500',
      seats: '30',
      level: 'Beginner',
      description: 'Hands-on training on drip system design, installation, and maintenance'
    },
    {
      id: 3,
      title: 'Smart Farming with IoT',
      type: 'Online',
      duration: '4 weeks',
      date: 'Nov 10-Dec 8, 2025',
      trainer: 'Prof. Anita Sharma',
      location: 'Online (Live Sessions)',
      fee: '₹1,000',
      seats: '50',
      level: 'Advanced',
      description: 'Learn to use sensors, automation, and data analytics for precision farming'
    },
    {
      id: 4,
      title: 'Integrated Pest Management',
      type: 'Offline',
      duration: '3 days',
      date: 'Oct 25-27, 2025',
      trainer: 'Dr. Kavita Singh',
      location: 'Agricultural University, Haryana',
      fee: 'Free',
      seats: '40',
      level: 'Intermediate',
      description: 'Comprehensive IPM strategies, biological control, and pesticide safety'
    },
    {
      id: 5,
      title: 'Soil Health Management',
      type: 'Hybrid',
      duration: '1 week',
      date: 'Nov 5-12, 2025',
      trainer: 'Dr. Ramesh Kumar',
      location: 'Online + Field Visit',
      fee: '₹800',
      seats: '25',
      level: 'Intermediate',
      description: 'Soil testing, nutrient management, and organic matter improvement techniques'
    },
    {
      id: 6,
      title: 'Greenhouse Farming Masterclass',
      type: 'Offline',
      duration: '5 days',
      date: 'Dec 1-5, 2025',
      trainer: 'Mr. Vijay Deshmukh',
      location: 'Demo Farm, Maharashtra',
      fee: '₹2,000',
      seats: '20',
      level: 'Advanced',
      description: 'Complete greenhouse setup, climate control, and year-round production'
    },
    {
      id: 7,
      title: 'Agricultural Drone Operation',
      type: 'Offline',
      duration: '3 days',
      date: 'Nov 15-17, 2025',
      trainer: 'Capt. Arun Mehta',
      location: 'Training Center, Gujarat',
      fee: '₹3,000',
      seats: '15',
      level: 'Advanced',
      description: 'Drone flying, crop monitoring, spraying operations, and regulations'
    },
    {
      id: 8,
      title: 'Vermicompost Production Training',
      type: 'Online',
      duration: '2 weeks',
      date: 'Oct 28-Nov 10, 2025',
      trainer: 'Ms. Priya Nair',
      location: 'Online (Recorded + Live)',
      fee: 'Free',
      seats: '200',
      level: 'Beginner',
      description: 'Setup, maintenance, and business opportunities in vermicompost production'
    },
    {
      id: 9,
      title: 'Market Linkage & Export Training',
      type: 'Hybrid',
      duration: '4 days',
      date: 'Dec 10-13, 2025',
      trainer: 'Mr. Sanjay Gupta',
      location: 'Online + Market Visit',
      fee: '₹1,500',
      seats: '30',
      level: 'Intermediate',
      description: 'Connect with buyers, export procedures, quality standards, and pricing'
    }
  ];

  const types = ['All', 'Online', 'Offline', 'Hybrid'];
  const filteredPrograms = filter === 'All' ? programs : programs.filter(p => p.type === filter);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🎓 Training Programs</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Enhance your farming skills with expert-led training programs and workshops
          </p>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg shadow-xl p-12 text-white text-center mb-12">
          <div className="text-6xl mb-6">📚</div>
          <h2 className="text-3xl font-bold mb-4">Learn from the Experts</h2>
          <p className="text-xl text-purple-50 max-w-3xl mx-auto">
            Join our training programs to learn modern farming techniques, get certified, and connect with fellow farmers
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2 justify-center">
          {types.map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                filter === type
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-primary-50 shadow-sm'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredPrograms.map((program) => (
            <div key={program.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  program.type === 'Online' ? 'bg-blue-100 text-blue-800' :
                  program.type === 'Offline' ? 'bg-green-100 text-green-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {program.type}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  program.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                  program.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {program.level}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{program.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-700">
                  <span className="mr-2">📅</span>
                  <span>{program.date}</span>
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <span className="mr-2">⏱️</span>
                  <span>{program.duration}</span>
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <span className="mr-2">👨‍🏫</span>
                  <span>{program.trainer}</span>
                </div>
                <div className="flex items-center text-sm text-gray-700">
                  <span className="mr-2">📍</span>
                  <span>{program.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <p className="text-sm text-gray-600">Fee</p>
                  <p className="text-lg font-bold text-primary-600">{program.fee}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Seats Left</p>
                  <p className="text-lg font-bold text-gray-900">{program.seats}</p>
                </div>
              </div>

              <button className="w-full mt-4 bg-primary-600 text-white py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                Register Now
              </button>
            </div>
          ))}
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
            <span className="text-2xl mr-2">💡</span>
            Why Join Our Training Programs?
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Learn from experienced trainers and industry experts</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Get certificates recognized by agricultural departments</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Network with fellow farmers and share experiences</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Hands-on practical training with real equipment</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Access to training materials and resources</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Post-training support and guidance</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TrainingPrograms;
