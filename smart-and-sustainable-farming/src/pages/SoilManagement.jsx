import React, { useState } from 'react';

const SoilManagement = () => {
  const [checkedItems, setCheckedItems] = useState({});

  const soilTypes = [
    {
      type: 'Sandy Soil',
      icon: '🏖️',
      characteristics: 'Light, drains quickly, low nutrients',
      bestFor: 'Root vegetables, melons, tomatoes',
      improvement: 'Add organic matter, compost, mulch regularly'
    },
    {
      type: 'Clay Soil',
      icon: '🧱',
      characteristics: 'Heavy, retains water, nutrient-rich',
      bestFor: 'Rice, wheat, vegetables',
      improvement: 'Add sand, organic matter, avoid overworking'
    },
    {
      type: 'Loamy Soil',
      icon: '🌱',
      characteristics: 'Perfect balance, well-draining, fertile',
      bestFor: 'Most crops, vegetables, fruits',
      improvement: 'Maintain with compost and crop rotation'
    },
    {
      type: 'Silt Soil',
      icon: '💧',
      characteristics: 'Smooth, retains moisture, fertile',
      bestFor: 'Vegetables, grains',
      improvement: 'Add organic matter, prevent compaction'
    },
    {
      type: 'Peaty Soil',
      icon: '🍂',
      characteristics: 'High organic matter, acidic, retains water',
      bestFor: 'Root crops, brassicas',
      improvement: 'Add lime to reduce acidity'
    },
    {
      type: 'Chalky Soil',
      icon: '⚪',
      characteristics: 'Alkaline, stony, drains well',
      bestFor: 'Brassicas, spinach',
      improvement: 'Add acidic organic matter, mulch'
    }
  ];

  const nutrients = [
    {
      name: 'Nitrogen (N)',
      icon: '🌿',
      role: 'Leaf growth, green color',
      deficiency: 'Yellow leaves, stunted growth',
      sources: 'Compost, manure, legumes, urea',
      color: 'bg-green-100 text-green-800'
    },
    {
      name: 'Phosphorus (P)',
      icon: '🌸',
      role: 'Root development, flowering',
      deficiency: 'Purple leaves, poor roots',
      sources: 'Bone meal, rock phosphate, DAP',
      color: 'bg-purple-100 text-purple-800'
    },
    {
      name: 'Potassium (K)',
      icon: '💪',
      role: 'Disease resistance, fruit quality',
      deficiency: 'Brown leaf edges, weak stems',
      sources: 'Wood ash, potash, banana peels',
      color: 'bg-orange-100 text-orange-800'
    },
    {
      name: 'Calcium (Ca)',
      icon: '🦴',
      role: 'Cell wall strength, root growth',
      deficiency: 'Blossom end rot, tip burn',
      sources: 'Lime, gypsum, eggshells',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      name: 'Magnesium (Mg)',
      icon: '⚡',
      role: 'Photosynthesis, enzyme activation',
      deficiency: 'Yellow between leaf veins',
      sources: 'Epsom salt, dolomite lime',
      color: 'bg-yellow-100 text-yellow-800'
    },
    {
      name: 'Sulfur (S)',
      icon: '🔥',
      role: 'Protein synthesis, chlorophyll',
      deficiency: 'Light green leaves, slow growth',
      sources: 'Gypsum, sulfur fertilizers',
      color: 'bg-red-100 text-red-800'
    }
  ];

  const testingMethods = [
    {
      method: 'Soil Testing Lab',
      icon: '🔬',
      accuracy: 'Very High',
      cost: '₹200-500',
      time: '3-7 days',
      tests: 'pH, NPK, micronutrients, organic matter',
      recommended: true
    },
    {
      method: 'DIY pH Test Kit',
      icon: '🧪',
      accuracy: 'Medium',
      cost: '₹100-300',
      time: 'Instant',
      tests: 'pH level only',
      recommended: false
    },
    {
      method: 'Mobile Soil Testing',
      icon: '🚐',
      accuracy: 'High',
      cost: 'Free (Govt)',
      time: '1-2 days',
      tests: 'pH, NPK, recommendations',
      recommended: true
    },
    {
      method: 'Digital Soil Sensor',
      icon: '📱',
      accuracy: 'Medium-High',
      cost: '₹2000-5000',
      time: 'Instant',
      tests: 'pH, moisture, NPK',
      recommended: false
    }
  ];

  const improvementPractices = [
    {
      practice: 'Add Organic Matter',
      icon: '🍂',
      description: 'Mix compost, manure, or crop residues into soil',
      frequency: 'Every season',
      benefits: ['Improves structure', 'Increases nutrients', 'Enhances water retention']
    },
    {
      practice: 'Crop Rotation',
      icon: '🔄',
      description: 'Rotate different crop families each season',
      frequency: 'Every season',
      benefits: ['Prevents nutrient depletion', 'Reduces pests', 'Improves soil health']
    },
    {
      practice: 'Cover Cropping',
      icon: '🌾',
      description: 'Grow cover crops during off-season',
      frequency: 'Off-season',
      benefits: ['Prevents erosion', 'Adds nitrogen', 'Suppresses weeds']
    },
    {
      practice: 'Mulching',
      icon: '🍃',
      description: 'Cover soil with organic materials',
      frequency: 'Ongoing',
      benefits: ['Retains moisture', 'Controls temperature', 'Reduces weeds']
    },
    {
      practice: 'Minimal Tillage',
      icon: '🚜',
      description: 'Reduce soil disturbance',
      frequency: 'As needed',
      benefits: ['Preserves structure', 'Protects organisms', 'Reduces erosion']
    },
    {
      practice: 'pH Adjustment',
      icon: '⚖️',
      description: 'Add lime (acidic) or sulfur (alkaline)',
      frequency: 'As needed',
      benefits: ['Optimizes nutrient availability', 'Improves crop growth', 'Balances soil']
    }
  ];

  const healthChecklist = [
    { id: 1, item: 'Soil pH is between 6.0-7.5', category: 'pH Level' },
    { id: 2, item: 'Good drainage (water doesn\'t pool)', category: 'Drainage' },
    { id: 3, item: 'Rich, dark color indicating organic matter', category: 'Appearance' },
    { id: 4, item: 'Earthworms present in soil', category: 'Biology' },
    { id: 5, item: 'Crumbly texture, not too hard or sandy', category: 'Texture' },
    { id: 6, item: 'No foul smell (should smell earthy)', category: 'Smell' },
    { id: 7, item: 'Plants grow vigorously without yellowing', category: 'Plant Health' },
    { id: 8, item: 'Adequate organic matter (3-5%)', category: 'Nutrients' },
    { id: 9, item: 'No salt deposits on surface', category: 'Salinity' },
    { id: 10, item: 'Good water retention but not waterlogged', category: 'Moisture' }
  ];

  const handleCheckboxChange = (id) => {
    setCheckedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const healthScore = Math.round((checkedCount / healthChecklist.length) * 100);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🧪 Soil Management</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Master the foundation of successful farming - learn about soil types, nutrients, 
            testing methods, and practices to improve soil health
          </p>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-lg shadow-xl p-12 text-white text-center mb-12">
          <div className="text-6xl mb-6">🌍</div>
          <h2 className="text-3xl font-bold mb-4">Healthy Soil = Healthy Crops</h2>
          <p className="text-xl text-amber-50 max-w-3xl mx-auto">
            Soil is a living ecosystem. Proper soil management ensures sustainable productivity, 
            better yields, and long-term farm success.
          </p>
        </div>

        {/* Soil Types */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Types of Soil</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {soilTypes.map((soil, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6">
                <div className="text-5xl mb-4 text-center">{soil.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{soil.type}</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Characteristics:</p>
                    <p className="text-sm text-gray-600">{soil.characteristics}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Best For:</p>
                    <p className="text-sm text-gray-600">{soil.bestFor}</p>
                  </div>
                  <div className="bg-primary-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-primary-900 mb-1">How to Improve:</p>
                    <p className="text-sm text-primary-800">{soil.improvement}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Essential Nutrients */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Essential Nutrients (NPK+)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nutrients.map((nutrient, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-3">{nutrient.icon}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${nutrient.color}`}>
                    {nutrient.name}
                  </span>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Role:</p>
                    <p className="text-sm text-gray-600">{nutrient.role}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Deficiency Signs:</p>
                    <p className="text-sm text-red-600">{nutrient.deficiency}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-gray-900 mb-1">Sources:</p>
                    <p className="text-sm text-gray-700">{nutrient.sources}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soil Testing Methods */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Soil Testing Methods</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testingMethods.map((test, index) => (
              <div key={index} className={`bg-white rounded-lg shadow-md p-6 ${test.recommended ? 'ring-2 ring-primary-500' : ''}`}>
                {test.recommended && (
                  <div className="bg-primary-600 text-white text-xs font-bold px-2 py-1 rounded mb-3 inline-block">
                    RECOMMENDED
                  </div>
                )}
                <div className="text-5xl mb-4 text-center">{test.icon}</div>
                <h3 className="font-bold text-gray-900 mb-3 text-center">{test.method}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Accuracy:</span>
                    <span className="font-semibold text-gray-900">{test.accuracy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cost:</span>
                    <span className="font-semibold text-gray-900">{test.cost}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time:</span>
                    <span className="font-semibold text-gray-900">{test.time}</span>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-xs text-gray-600">{test.tests}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soil Improvement Practices */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Soil Improvement Practices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {improvementPractices.map((practice, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-3">{practice.icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-900">{practice.practice}</h3>
                    <span className="text-xs text-primary-600 font-medium">{practice.frequency}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">{practice.description}</p>
                <div className="bg-primary-50 rounded-lg p-3">
                  <p className="text-xs font-semibold text-primary-900 mb-2">Benefits:</p>
                  <ul className="space-y-1">
                    {practice.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-xs text-primary-800 flex items-start">
                        <span className="mr-1">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soil Health Checklist */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Soil Health Checklist</h2>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="mb-6 text-center">
              <div className="inline-block">
                <div className="text-5xl font-bold text-primary-600 mb-2">
                  {healthScore}%
                </div>
                <p className="text-gray-600">Health Score</p>
                <p className="text-sm text-gray-500">({checkedCount} of {healthChecklist.length} checked)</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {healthChecklist.map((item) => (
                <div key={item.id} className="flex items-start p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <input
                    type="checkbox"
                    id={`check-${item.id}`}
                    checked={checkedItems[item.id] || false}
                    onChange={() => handleCheckboxChange(item.id)}
                    className="mt-1 mr-3 w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <label htmlFor={`check-${item.id}`} className="flex-1 cursor-pointer">
                    <p className="font-medium text-gray-900">{item.item}</p>
                    <p className="text-xs text-gray-500">{item.category}</p>
                  </label>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-primary-50 rounded-lg">
              <p className="text-sm text-primary-900">
                <strong>Interpretation:</strong> {' '}
                {healthScore >= 80 && 'Excellent! Your soil is in great condition.'}
                {healthScore >= 60 && healthScore < 80 && 'Good! Minor improvements needed.'}
                {healthScore >= 40 && healthScore < 60 && 'Fair. Focus on soil improvement practices.'}
                {healthScore < 40 && 'Needs attention. Implement multiple improvement strategies.'}
              </p>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
            <span className="text-2xl mr-2">💡</span>
            Pro Tips for Soil Management
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Test your soil at least once a year before planting season</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Never leave soil bare - use cover crops or mulch</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Add organic matter regularly to maintain soil health</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Avoid over-tilling which can damage soil structure</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Monitor pH levels and adjust as needed for your crops</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Practice crop rotation to prevent nutrient depletion</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SoilManagement;
