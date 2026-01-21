import React from 'react';

const Sustainability = () => {
  const practices = [
    {
      id: 1,
      title: 'Water Conservation',
      icon: '💧',
      description: 'Efficient water management techniques to reduce waste and ensure sustainable use.',
      methods: [
        'Drip irrigation systems',
        'Rainwater harvesting',
        'Mulching to retain moisture',
        'Scheduling irrigation based on crop needs',
        'Using drought-resistant crop varieties'
      ]
    },
    {
      id: 2,
      title: 'Crop Rotation',
      icon: '🔄',
      description: 'Alternating crops to improve soil health, reduce pests, and increase yields.',
      methods: [
        'Rotate between legumes and cereals',
        'Include cover crops in rotation',
        'Break pest and disease cycles',
        'Improve soil structure and fertility',
        'Reduce dependency on chemical inputs'
      ]
    },
    {
      id: 3,
      title: 'Organic Farming',
      icon: '🌿',
      description: 'Natural farming methods without synthetic chemicals for healthier produce.',
      methods: [
        'Use organic compost and manure',
        'Natural pest control methods',
        'Biological fertilizers',
        'Avoid synthetic pesticides',
        'Promote biodiversity'
      ]
    },
    {
      id: 4,
      title: 'Renewable Energy',
      icon: '☀️',
      description: 'Harness clean energy sources to power farm operations sustainably.',
      methods: [
        'Solar panels for electricity',
        'Solar water pumps',
        'Biogas from farm waste',
        'Wind turbines where applicable',
        'Reduce carbon footprint'
      ]
    },
    {
      id: 5,
      title: 'Soil Health Management',
      icon: '🌱',
      description: 'Maintain and improve soil fertility for long-term productivity.',
      methods: [
        'Regular soil testing',
        'Add organic matter',
        'Minimize soil disturbance',
        'Prevent erosion with cover crops',
        'Balance pH levels naturally'
      ]
    },
    {
      id: 6,
      title: 'Integrated Pest Management',
      icon: '🐛',
      description: 'Eco-friendly pest control combining multiple strategies.',
      methods: [
        'Encourage beneficial insects',
        'Use pheromone traps',
        'Companion planting',
        'Neem and botanical pesticides',
        'Regular monitoring and early intervention'
      ]
    }
  ];

  const didYouKnow = [
    {
      id: 1,
      fact: 'Agriculture uses 70% of global freshwater',
      icon: '💧',
      detail: 'Efficient irrigation can reduce water usage by up to 50% while maintaining yields.'
    },
    {
      id: 2,
      fact: 'Healthy soil stores more carbon than forests',
      icon: '🌍',
      detail: 'Sustainable farming practices can help combat climate change by sequestering carbon.'
    },
    {
      id: 3,
      fact: 'Crop rotation increases yields by 20-30%',
      icon: '📈',
      detail: 'Rotating crops naturally improves soil health and reduces pest problems.'
    },
    {
      id: 4,
      fact: 'Organic farming supports 30% more biodiversity',
      icon: '🦋',
      detail: 'Chemical-free farming creates healthier ecosystems for beneficial organisms.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sustainable Farming Practices</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Adopt eco-friendly methods that protect the environment while ensuring profitable farming
          </p>
        </div>

        {/* Practices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {practices.map((practice) => (
            <div
              key={practice.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6"
            >
              <div className="text-5xl mb-4 text-center">{practice.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                {practice.title}
              </h3>
              <p className="text-gray-600 mb-4 text-sm text-center">
                {practice.description}
              </p>
              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-900 mb-3 text-sm">Key Methods:</h4>
                <ul className="space-y-2">
                  {practice.methods.map((method, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-600">
                      <span className="text-primary-500 mr-2 mt-0.5 flex-shrink-0">✓</span>
                      <span>{method}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Did You Know Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Did You Know?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {didYouKnow.map((item) => (
              <div
                key={item.id}
                className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-6 border-l-4 border-primary-500"
              >
                <div className="flex items-start">
                  <div className="text-4xl mr-4">{item.icon}</div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.fact}</h3>
                    <p className="text-gray-700 text-sm">{item.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Why Sustainable Farming Matters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Environmental</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>Protects biodiversity</li>
                <li>Reduces pollution</li>
                <li>Conserves resources</li>
                <li>Fights climate change</li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Economic</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>Lower input costs</li>
                <li>Premium prices for organic</li>
                <li>Long-term profitability</li>
                <li>Reduced health expenses</li>
              </ul>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">👨‍🌾</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Social</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>Healthier communities</li>
                <li>Food security</li>
                <li>Better quality produce</li>
                <li>Future generations benefit</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Steps */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Start Your Sustainability Journey</h2>
          <p className="text-xl mb-6 text-primary-50">
            Every small step towards sustainable farming makes a big difference
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">1️⃣</div>
              <p className="text-sm">Assess your current practices</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">2️⃣</div>
              <p className="text-sm">Choose one practice to start</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">3️⃣</div>
              <p className="text-sm">Learn and implement gradually</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-3xl mb-2">4️⃣</div>
              <p className="text-sm">Monitor and expand efforts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sustainability;
