import React from 'react';

const OrganicFarming = () => {
  const benefits = [
    {
      id: 1,
      title: 'Healthier Soil',
      icon: '🌱',
      description: 'Organic farming improves soil structure, increases water retention, and promotes beneficial microorganisms.'
    },
    {
      id: 2,
      title: 'No Chemical Residues',
      icon: '🚫',
      description: 'Eliminates harmful pesticide and fertilizer residues from crops, making them safer for consumption.'
    },
    {
      id: 3,
      title: 'Higher Market Value',
      icon: '💰',
      description: 'Organic produce commands premium prices in the market, increasing farmer profitability.'
    },
    {
      id: 4,
      title: 'Environmental Protection',
      icon: '🌍',
      description: 'Reduces pollution, conserves water, and protects biodiversity and ecosystems.'
    },
    {
      id: 5,
      title: 'Sustainable Farming',
      icon: '♻️',
      description: 'Promotes long-term agricultural sustainability without depleting natural resources.'
    },
    {
      id: 6,
      title: 'Better Nutrition',
      icon: '🥗',
      description: 'Organic crops often contain higher levels of vitamins, minerals, and antioxidants.'
    }
  ];

  const naturalFertilizers = [
    {
      name: 'Compost',
      icon: '🍂',
      ingredients: 'Kitchen waste, dry leaves, cow dung',
      benefits: 'Rich in nutrients, improves soil structure',
      howToMake: 'Layer green and brown materials, keep moist, turn regularly for 2-3 months'
    },
    {
      name: 'Vermicompost',
      icon: '🪱',
      ingredients: 'Earthworms, organic waste, soil',
      benefits: 'High in NPK, improves water retention',
      howToMake: 'Add earthworms to organic waste in a bin, maintain moisture, harvest after 45-60 days'
    },
    {
      name: 'Green Manure',
      icon: '🌿',
      ingredients: 'Leguminous crops (dhaincha, sunhemp)',
      benefits: 'Adds nitrogen, suppresses weeds',
      howToMake: 'Grow cover crops, plow them into soil before flowering'
    },
    {
      name: 'Cow Dung Manure',
      icon: '🐄',
      ingredients: 'Fresh cow dung, water',
      benefits: 'Balanced nutrients, improves soil health',
      howToMake: 'Mix cow dung with water, let it decompose for 15-20 days'
    },
    {
      name: 'Neem Cake',
      icon: '🌳',
      ingredients: 'Neem seed residue after oil extraction',
      benefits: 'Pest repellent, slow-release nitrogen',
      howToMake: 'Apply directly to soil or mix with compost'
    },
    {
      name: 'Bone Meal',
      icon: '🦴',
      ingredients: 'Ground animal bones',
      benefits: 'High in phosphorus and calcium',
      howToMake: 'Purchase ready-made or grind bones finely'
    }
  ];

  const pestControl = [
    {
      method: 'Neem Oil Spray',
      icon: '🌿',
      use: 'Controls aphids, whiteflies, mites',
      recipe: 'Mix 5ml neem oil + 1L water + few drops soap'
    },
    {
      method: 'Garlic-Chili Spray',
      icon: '🌶️',
      use: 'Repels insects and pests',
      recipe: 'Blend garlic + chili + water, strain, spray'
    },
    {
      method: 'Companion Planting',
      icon: '🌻',
      use: 'Natural pest deterrent',
      recipe: 'Plant marigolds, basil near crops'
    },
    {
      method: 'Pheromone Traps',
      icon: '🪤',
      use: 'Attracts and traps male insects',
      recipe: 'Use ready-made traps from market'
    }
  ];

  const steps = [
    {
      step: 1,
      title: 'Stop Chemical Use',
      description: 'Gradually reduce and eliminate synthetic fertilizers and pesticides',
      duration: '3-6 months'
    },
    {
      step: 2,
      title: 'Build Soil Health',
      description: 'Add organic matter through compost, manure, and green manure',
      duration: '6-12 months'
    },
    {
      step: 3,
      title: 'Start Composting',
      description: 'Set up compost pits and vermicompost units on your farm',
      duration: 'Ongoing'
    },
    {
      step: 4,
      title: 'Practice Crop Rotation',
      description: 'Rotate crops to prevent pest buildup and maintain soil fertility',
      duration: 'Every season'
    },
    {
      step: 5,
      title: 'Get Certified',
      description: 'Apply for organic certification (PGS or third-party)',
      duration: '3 years transition'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🌿 Organic Farming</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Learn how to grow crops naturally without synthetic chemicals, improve soil health, 
            and produce healthier food while protecting the environment
          </p>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg shadow-xl p-12 text-white text-center mb-12">
          <div className="text-6xl mb-6">🌾</div>
          <h2 className="text-3xl font-bold mb-4">Why Choose Organic Farming?</h2>
          <p className="text-xl text-green-50 max-w-3xl mx-auto">
            Organic farming is not just a method—it's a commitment to sustainable agriculture, 
            healthier food, and a better future for our planet and farmers.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Key Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6">
                <div className="text-5xl mb-4 text-center">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{benefit.title}</h3>
                <p className="text-gray-600 text-center">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Natural Fertilizers */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Natural Fertilizers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {naturalFertilizers.map((fertilizer, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-3">{fertilizer.icon}</span>
                  <h3 className="text-xl font-bold text-gray-900">{fertilizer.name}</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Ingredients:</p>
                    <p className="text-sm text-gray-600">{fertilizer.ingredients}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">Benefits:</p>
                    <p className="text-sm text-gray-600">{fertilizer.benefits}</p>
                  </div>
                  <div className="bg-primary-50 rounded-lg p-3">
                    <p className="text-sm font-semibold text-primary-900 mb-1">How to Make:</p>
                    <p className="text-sm text-primary-800">{fertilizer.howToMake}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Organic Pest Control */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Organic Pest Control</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pestControl.map((pest, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="text-5xl mb-4">{pest.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{pest.method}</h3>
                <p className="text-sm text-gray-600 mb-3">{pest.use}</p>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-green-900 font-medium">{pest.recipe}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step-by-Step Guide */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            How to Transition to Organic Farming
          </h2>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="space-y-6">
              {steps.map((item) => (
                <div key={item.step} className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xl mr-4">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certification Info */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-8 text-white mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Organic Certification in India</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">🏅 PGS Certification</h3>
              <p className="text-primary-50 mb-3">
                Participatory Guarantee System - Community-based certification
              </p>
              <ul className="space-y-2 text-primary-50">
                <li>✓ Lower cost</li>
                <li>✓ Faster process</li>
                <li>✓ Group certification</li>
                <li>✓ Suitable for domestic market</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">🌍 Third-Party Certification</h3>
              <p className="text-primary-50 mb-3">
                International standards (NPOP, EU, USDA)
              </p>
              <ul className="space-y-2 text-primary-50">
                <li>✓ Export eligibility</li>
                <li>✓ Higher premium</li>
                <li>✓ Globally recognized</li>
                <li>✓ Strict compliance</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
            <span className="text-2xl mr-2">💡</span>
            Pro Tips for Organic Farming Success
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Start small and gradually expand your organic area</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Maintain detailed records of all inputs and practices</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Join farmer groups for knowledge sharing and support</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Focus on building soil health before expecting high yields</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Diversify crops to reduce risk and improve soil health</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Connect with organic buyers before harvesting</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default OrganicFarming;
