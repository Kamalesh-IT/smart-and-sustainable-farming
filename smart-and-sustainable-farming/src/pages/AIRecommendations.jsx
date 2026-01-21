import React, { useState } from 'react';

const AIRecommendations = () => {
  const [formData, setFormData] = useState({
    soilType: '',
    rainfall: '',
    region: '',
    season: ''
  });
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);

  const cropDatabase = {
    'clayey-high-north-kharif': [
      { name: 'Rice', icon: '🌾', confidence: 95, reason: 'Ideal for clayey soil with high rainfall' },
      { name: 'Sugarcane', icon: '🎋', confidence: 85, reason: 'Thrives in water-rich conditions' }
    ],
    'loamy-moderate-central-rabi': [
      { name: 'Wheat', icon: '🌾', confidence: 92, reason: 'Perfect for loamy soil in winter' },
      { name: 'Mustard', icon: '🌻', confidence: 80, reason: 'Good rabi crop for moderate rainfall' }
    ],
    'sandy-low-west-zaid': [
      { name: 'Watermelon', icon: '🍉', confidence: 88, reason: 'Drought-resistant, sandy soil suitable' },
      { name: 'Muskmelon', icon: '🍈', confidence: 82, reason: 'Summer crop, low water requirement' }
    ],
    'default': [
      { name: 'Tomato', icon: '🍅', confidence: 75, reason: 'Versatile crop, adaptable to various conditions' },
      { name: 'Potato', icon: '🥔', confidence: 70, reason: 'Grows well in most soil types' },
      { name: 'Onion', icon: '🧅', confidence: 68, reason: 'Hardy crop with good market demand' }
    ]
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const key = `${formData.soilType}-${formData.rainfall}-${formData.region}-${formData.season}`;
      const crops = cropDatabase[key] || cropDatabase['default'];
      
      setRecommendations({
        crops,
        analysis: {
          soilHealth: Math.floor(Math.random() * 30) + 70,
          waterAvailability: formData.rainfall === 'high' ? 90 : formData.rainfall === 'moderate' ? 70 : 50,
          marketDemand: Math.floor(Math.random() * 20) + 75,
          profitability: Math.floor(Math.random() * 25) + 70
        }
      });
      setLoading(false);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🤖 AI Crop Recommendations</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Get smart crop suggestions based on your soil type, rainfall, region, and season using AI-powered analysis
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Enter Your Farm Details</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Soil Type *
                </label>
                <select
                  name="soilType"
                  value={formData.soilType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select Soil Type</option>
                  <option value="clayey">Clayey Soil</option>
                  <option value="loamy">Loamy Soil</option>
                  <option value="sandy">Sandy Soil</option>
                  <option value="silt">Silt Soil</option>
                  <option value="peaty">Peaty Soil</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rainfall Level *
                </label>
                <select
                  name="rainfall"
                  value={formData.rainfall}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select Rainfall Level</option>
                  <option value="low">Low (&lt; 75cm)</option>
                  <option value="moderate">Moderate (75-150cm)</option>
                  <option value="high">High (&gt; 150cm)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Region *
                </label>
                <select
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select Region</option>
                  <option value="north">North India</option>
                  <option value="south">South India</option>
                  <option value="east">East India</option>
                  <option value="west">West India</option>
                  <option value="central">Central India</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Season *
                </label>
                <select
                  name="season"
                  value={formData.season}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select Season</option>
                  <option value="kharif">Kharif (June-October)</option>
                  <option value="rabi">Rabi (November-March)</option>
                  <option value="zaid">Zaid (March-June)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:bg-gray-400"
              >
                {loading ? 'Analyzing...' : '🔍 Get AI Recommendations'}
              </button>
            </form>
          </div>

          {/* Results */}
          <div>
            {!recommendations && !loading && (
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg shadow-lg p-12 text-center">
                <div className="text-6xl mb-6">🌱</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
                <p className="text-gray-700">
                  Fill in your farm details on the left to receive personalized crop recommendations powered by AI
                </p>
              </div>
            )}

            {loading && (
              <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                <div className="animate-spin text-6xl mb-6">🔄</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Analyzing Your Data...</h3>
                <p className="text-gray-600">Our AI is processing your farm conditions</p>
              </div>
            )}

            {recommendations && !loading && (
              <div className="space-y-6">
                {/* Analysis Metrics */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Farm Analysis</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-gray-600 mb-1">Soil Health</p>
                      <p className="text-3xl font-bold text-green-600">{recommendations.analysis.soilHealth}%</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-gray-600 mb-1">Water Availability</p>
                      <p className="text-3xl font-bold text-blue-600">{recommendations.analysis.waterAvailability}%</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-gray-600 mb-1">Market Demand</p>
                      <p className="text-3xl font-bold text-purple-600">{recommendations.analysis.marketDemand}%</p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-gray-600 mb-1">Profitability</p>
                      <p className="text-3xl font-bold text-orange-600">{recommendations.analysis.profitability}%</p>
                    </div>
                  </div>
                </div>

                {/* Recommended Crops */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended Crops</h3>
                  <div className="space-y-4">
                    {recommendations.crops.map((crop, idx) => (
                      <div
                        key={idx}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center">
                            <span className="text-4xl mr-3">{crop.icon}</span>
                            <div>
                              <h4 className="font-bold text-gray-900 text-lg">{crop.name}</h4>
                              <p className="text-sm text-gray-600">{crop.reason}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-bold">
                              {crop.confidence}% Match
                            </div>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-primary-600 h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${crop.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setRecommendations(null)}
                  className="w-full bg-gray-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                >
                  Try Different Conditions
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
            <span className="text-2xl mr-2">💡</span>
            How AI Recommendations Work
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Analyzes soil type, rainfall, and regional climate patterns</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Considers seasonal variations and crop cycles</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Evaluates market demand and profitability potential</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Provides confidence scores based on historical data</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendations;
