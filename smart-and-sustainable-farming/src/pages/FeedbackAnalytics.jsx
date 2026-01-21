import React from 'react';

const FeedbackAnalytics = () => {
  const stats = [
    { label: 'Total Feedback', value: '1,247', icon: '📊', color: 'bg-blue-500' },
    { label: 'Average Rating', value: '4.6/5', icon: '⭐', color: 'bg-yellow-500' },
    { label: 'Response Rate', value: '89%', icon: '✅', color: 'bg-green-500' },
    { label: 'Satisfaction', value: '92%', icon: '😊', color: 'bg-purple-500' }
  ];

  const ratingDistribution = [
    { stars: 5, count: 687, percentage: 55 },
    { stars: 4, count: 374, percentage: 30 },
    { stars: 3, count: 125, percentage: 10 },
    { stars: 2, count: 37, percentage: 3 },
    { stars: 1, count: 24, percentage: 2 }
  ];

  const categories = [
    { name: 'User Interface', rating: 4.7, feedback: 234 },
    { name: 'Content Quality', rating: 4.8, feedback: 198 },
    { name: 'Weather Accuracy', rating: 4.5, feedback: 156 },
    { name: 'Market Prices', rating: 4.6, feedback: 143 },
    { name: 'Customer Support', rating: 4.9, feedback: 167 }
  ];

  const recentFeedback = [
    { user: 'Ramesh K.', rating: 5, comment: 'Excellent platform! Weather alerts are very accurate.', date: '2 hours ago' },
    { user: 'Sunita D.', rating: 4, comment: 'Very helpful for crop planning. Need more regional languages.', date: '5 hours ago' },
    { user: 'Vijay P.', rating: 5, comment: 'AI recommendations helped me choose the right crops!', date: '1 day ago' },
    { user: 'Lakshmi R.', rating: 5, comment: 'Market prices are updated daily. Very useful!', date: '1 day ago' }
  ];

  const suggestions = [
    { suggestion: 'Add more regional languages', count: 87, priority: 'High' },
    { suggestion: 'Offline mode for rural areas', count: 64, priority: 'High' },
    { suggestion: 'Video tutorials in local languages', count: 52, priority: 'Medium' },
    { suggestion: 'More crop varieties', count: 43, priority: 'Medium' },
    { suggestion: 'Mobile app version', count: 38, priority: 'High' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📈 Feedback Analytics</h1>
          <p className="text-lg text-gray-600">Admin dashboard for user feedback analysis</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-md p-6">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl mb-4`}>
                {stat.icon}
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Rating Distribution */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Rating Distribution</h2>
            <div className="space-y-4">
              {ratingDistribution.map((rating) => (
                <div key={rating.stars} className="flex items-center">
                  <div className="flex items-center w-20">
                    <span className="font-medium text-gray-900 mr-2">{rating.stars}</span>
                    <span className="text-yellow-400">⭐</span>
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div
                        className="bg-primary-600 h-4 rounded-full transition-all duration-500"
                        style={{ width: `${rating.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="text-gray-600 w-16 text-right">{rating.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Ratings */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Category Ratings</h2>
            <div className="space-y-4">
              {categories.map((category, idx) => (
                <div key={idx} className="border-b pb-4 last:border-b-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{category.name}</span>
                    <span className="text-lg font-bold text-primary-600">{category.rating}/5</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="w-full bg-gray-200 rounded-full h-2 mr-4">
                      <div
                        className="bg-primary-600 h-2 rounded-full"
                        style={{ width: `${(category.rating / 5) * 100}%` }}
                      ></div>
                    </div>
                    <span>{category.feedback} reviews</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Feedback */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Feedback</h2>
          <div className="space-y-4">
            {recentFeedback.map((feedback, idx) => (
              <div key={idx} className="border-b pb-4 last:border-b-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900">{feedback.user}</p>
                    <div className="flex items-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-sm ${i < feedback.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                          ⭐
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{feedback.date}</span>
                </div>
                <p className="text-gray-700">{feedback.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Suggestions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Top User Suggestions</h2>
          <div className="space-y-3">
            {suggestions.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{item.suggestion}</p>
                  <p className="text-sm text-gray-600">{item.count} users requested</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  item.priority === 'High' ? 'bg-red-100 text-red-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {item.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackAnalytics;
