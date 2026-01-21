import React, { useState } from 'react';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Ramesh Kumar',
    email: 'ramesh.kumar@example.com',
    phone: '+91 98765 43210',
    location: 'Punjab, India',
    farmSize: '25 acres',
    crops: ['Rice', 'Wheat', 'Cotton'],
    experience: '15 years',
    soilType: 'Loamy'
  });

  const savedCrops = [
    { name: 'Rice', icon: '🌾', season: 'Kharif', status: 'Growing' },
    { name: 'Wheat', icon: '🌾', season: 'Rabi', status: 'Planned' },
    { name: 'Cotton', icon: '🌱', season: 'Kharif', status: 'Harvested' }
  ];

  const recentActivity = [
    { action: 'Viewed Market Prices', time: '2 hours ago', icon: '💰' },
    { action: 'Checked Weather Forecast', time: '5 hours ago', icon: '🌦️' },
    { action: 'Read Blog Article', time: '1 day ago', icon: '📰' },
    { action: 'Joined Community Discussion', time: '2 days ago', icon: '💬' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">👤 My Profile</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-center mb-6">
                <div className="w-32 h-32 bg-primary-100 rounded-full mx-auto flex items-center justify-center text-6xl mb-4">
                  👨‍🌾
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{profile.name}</h2>
                <p className="text-gray-600">{profile.location}</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-700">
                  <span className="mr-3">📧</span>
                  <span className="text-sm">{profile.email}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="mr-3">📱</span>
                  <span className="text-sm">{profile.phone}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="mr-3">🌾</span>
                  <span className="text-sm">{profile.farmSize}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="mr-3">⏱️</span>
                  <span className="text-sm">{profile.experience} experience</span>
                </div>
              </div>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="w-full bg-primary-600 text-white py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                {isEditing ? 'Save Changes' : 'Edit Profile'}
              </button>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-lg shadow-md p-6 mt-6">
              <h3 className="font-bold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Crops Grown</span>
                  <span className="font-bold text-gray-900">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Articles Read</span>
                  <span className="font-bold text-gray-900">24</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Forum Posts</span>
                  <span className="font-bold text-gray-900">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Training Completed</span>
                  <span className="font-bold text-gray-900">5</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Saved Crops */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">My Crops</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {savedCrops.map((crop, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4">
                    <div className="text-4xl mb-2 text-center">{crop.icon}</div>
                    <h4 className="font-bold text-gray-900 text-center mb-1">{crop.name}</h4>
                    <p className="text-sm text-gray-600 text-center mb-2">{crop.season}</p>
                    <span className={`block text-center text-xs px-2 py-1 rounded-full ${
                      crop.status === 'Growing' ? 'bg-green-100 text-green-800' :
                      crop.status === 'Planned' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {crop.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {recentActivity.map((activity, idx) => (
                  <div key={idx} className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <span className="text-3xl mr-4">{activity.icon}</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Preferences */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Email Notifications</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Weather Alerts</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Market Price Updates</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
