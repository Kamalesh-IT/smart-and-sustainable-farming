import React, { useState } from 'react';

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 0,
    feedback: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [feedbackList, setFeedbackList] = useState([]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRating = (rating) => {
    setFormData({
      ...formData,
      rating: rating
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Add feedback to list
    const newFeedback = {
      ...formData,
      id: Date.now(),
      date: new Date().toLocaleDateString()
    };
    
    setFeedbackList([newFeedback, ...feedbackList]);
    
    // Show success message
    setSubmitted(true);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      rating: 0,
      feedback: ''
    });

    // Hide success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  const getRatingEmoji = (rating) => {
    const emojis = ['😞', '😕', '😐', '😊', '😍'];
    return emojis[rating - 1] || '⭐';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🗣️ Your Feedback Matters</h1>
          <p className="text-lg text-gray-600">
            Help us improve by sharing your experience and suggestions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Feedback Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Submit Your Feedback</h2>

            {submitted && (
              <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
                <p className="font-semibold flex items-center">
                  <span className="text-2xl mr-2">✓</span>
                  Thank you for your feedback!
                </p>
                <p className="text-sm mt-1">Your input helps us serve farmers better.</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Your full name"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-3">
                  Rate Your Experience *
                </label>
                <div className="flex items-center justify-center space-x-2 bg-gray-50 rounded-lg p-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => handleRating(star)}
                      className={`text-5xl transition-transform hover:scale-110 ${
                        formData.rating >= star ? 'opacity-100' : 'opacity-30'
                      }`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
                {formData.rating > 0 && (
                  <p className="text-center mt-3 text-2xl">
                    {getRatingEmoji(formData.rating)}
                    <span className="ml-2 text-lg text-gray-600">
                      {formData.rating === 1 && 'Poor'}
                      {formData.rating === 2 && 'Fair'}
                      {formData.rating === 3 && 'Good'}
                      {formData.rating === 4 && 'Very Good'}
                      {formData.rating === 5 && 'Excellent'}
                    </span>
                  </p>
                )}
              </div>

              <div className="mb-6">
                <label htmlFor="feedback" className="block text-gray-700 font-medium mb-2">
                  Your Feedback / Suggestions *
                </label>
                <textarea
                  id="feedback"
                  name="feedback"
                  value={formData.feedback}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Share your experience, suggestions, or report any issues..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={formData.rating === 0}
                className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Submit Feedback
              </button>
            </form>
          </div>

          {/* Info & Recent Feedback */}
          <div className="space-y-6">
            {/* Why Feedback Matters */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
              <h3 className="text-2xl font-bold mb-4">Why Your Feedback Matters</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✨</span>
                  <div>
                    <p className="font-semibold">Improve Our Platform</p>
                    <p className="text-primary-50 text-sm">Help us add features that farmers need most</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">🎯</span>
                  <div>
                    <p className="font-semibold">Better Content</p>
                    <p className="text-primary-50 text-sm">Guide us to create more relevant guides and articles</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">🤝</span>
                  <div>
                    <p className="font-semibold">Community Growth</p>
                    <p className="text-primary-50 text-sm">Your insights help us serve the farming community better</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* What to Include */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">What to Include in Your Feedback</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2 mt-1">✓</span>
                  <span>Features you'd like to see added</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2 mt-1">✓</span>
                  <span>Issues or bugs you encountered</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2 mt-1">✓</span>
                  <span>Content topics you want to learn about</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2 mt-1">✓</span>
                  <span>Your overall experience using the site</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2 mt-1">✓</span>
                  <span>Suggestions for improvement</span>
                </li>
              </ul>
            </div>

            {/* Recent Feedback */}
            {feedbackList.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Feedback</h3>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {feedbackList.slice(0, 5).map((item) => (
                    <div key={item.id} className="border-l-4 border-primary-500 pl-4 py-2">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-gray-900">{item.name}</p>
                        <div className="flex items-center">
                          {[...Array(item.rating)].map((_, i) => (
                            <span key={i} className="text-yellow-400">⭐</span>
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mb-1">{item.feedback}</p>
                      <p className="text-xs text-gray-500">{item.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Feedback Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-2">
                {feedbackList.length || '500+'}
              </div>
              <p className="text-gray-600">Total Feedback</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">
                {feedbackList.filter(f => f.rating >= 4).length || '450+'}
              </div>
              <p className="text-gray-600">Positive Reviews</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {feedbackList.length > 0 
                  ? (feedbackList.reduce((sum, f) => sum + f.rating, 0) / feedbackList.length).toFixed(1)
                  : '4.5'}
              </div>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
          </div>
        </div>

        {/* Contact Alternative */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center text-lg">
            <span className="text-2xl mr-2">💡</span>
            Need Immediate Help?
          </h3>
          <p className="text-gray-700 mb-4">
            For urgent issues or specific questions, you can also reach us through:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/contact" className="block p-4 bg-white rounded-lg hover:shadow-md transition-shadow text-center">
              <div className="text-2xl mb-2">📧</div>
              <p className="font-medium text-gray-900">Contact Form</p>
            </a>
            <a href="/community" className="block p-4 bg-white rounded-lg hover:shadow-md transition-shadow text-center">
              <div className="text-2xl mb-2">💬</div>
              <p className="font-medium text-gray-900">Community Forum</p>
            </a>
            <a href="tel:1800-180-1551" className="block p-4 bg-white rounded-lg hover:shadow-md transition-shadow text-center">
              <div className="text-2xl mb-2">📞</div>
              <p className="font-medium text-gray-900">Call Support</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
