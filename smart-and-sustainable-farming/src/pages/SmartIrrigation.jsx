import React from 'react';

const SmartIrrigation = () => {
  const irrigationMethods = [
    {
      name: 'Drip Irrigation',
      icon: '💧',
      efficiency: '90-95%',
      waterSaving: '40-70%',
      cost: '₹40,000-80,000/acre',
      bestFor: 'Vegetables, fruits, cash crops',
      pros: ['Maximum water efficiency', 'Precise water delivery', 'Reduces weed growth', 'Fertilizer can be applied'],
      cons: ['Higher initial cost', 'Requires maintenance', 'Can clog with hard water']
    },
    {
      name: 'Sprinkler Irrigation',
      icon: '🚿',
      efficiency: '70-85%',
      waterSaving: '30-50%',
      cost: '₹25,000-50,000/acre',
      bestFor: 'Cereals, vegetables, lawns',
      pros: ['Uniform water distribution', 'Suitable for uneven land', 'Lower cost than drip', 'Easy to install'],
      cons: ['Wind can affect distribution', 'Higher water loss', 'Not suitable for all crops']
    },
    {
      name: 'Flood Irrigation',
      icon: '🌊',
      efficiency: '40-60%',
      waterSaving: '0%',
      cost: '₹5,000-15,000/acre',
      bestFor: 'Rice, wheat, sugarcane',
      pros: ['Low initial cost', 'Simple technology', 'Traditional method', 'No power needed'],
      cons: ['High water wastage', 'Uneven distribution', 'Soil erosion', 'Waterlogging risk']
    },
    {
      name: 'Micro-Sprinkler',
      icon: '💦',
      efficiency: '80-90%',
      waterSaving: '35-60%',
      cost: '₹30,000-60,000/acre',
      bestFor: 'Orchards, vegetables, flowers',
      pros: ['Better than flood', 'Covers larger area', 'Good for fruit trees', 'Moderate cost'],
      cons: ['Requires filtration', 'Maintenance needed', 'Power dependency']
    }
  ];

  const smartTechnologies = [
    {
      tech: 'Soil Moisture Sensors',
      icon: '📡',
      description: 'Measure soil water content in real-time',
      price: '₹2,000-10,000',
      benefits: ['Prevents over/under watering', 'Saves water 20-30%', 'Improves crop health', 'Data-driven decisions'],
      howItWorks: 'Sensors inserted in soil send moisture data to your phone/controller'
    },
    {
      tech: 'Automated Controllers',
      icon: '🎛️',
      description: 'Automatically control irrigation based on sensors',
      price: '₹15,000-50,000',
      benefits: ['Hands-free operation', 'Scheduled irrigation', 'Remote control', 'Weather-based adjustment'],
      howItWorks: 'Controller receives sensor data and opens/closes valves automatically'
    },
    {
      tech: 'Weather-Based Systems',
      icon: '🌦️',
      description: 'Adjust irrigation based on weather forecasts',
      price: '₹20,000-60,000',
      benefits: ['Prevents watering before rain', 'Optimizes water use', 'Reduces costs', 'Smart scheduling'],
      howItWorks: 'System connects to weather APIs and adjusts irrigation schedule'
    },
    {
      tech: 'Mobile App Control',
      icon: '📱',
      description: 'Control irrigation from your smartphone',
      price: '₹10,000-40,000',
      benefits: ['Monitor from anywhere', 'Real-time alerts', 'Historical data', 'Easy management'],
      howItWorks: 'App connects to irrigation system via WiFi/GSM for remote control'
    }
  ];

  const comparisonData = [
    { method: 'Flood', water: 100, cost: 10, efficiency: 50, labor: 80 },
    { method: 'Sprinkler', water: 60, cost: 50, efficiency: 75, labor: 40 },
    { method: 'Drip', water: 40, cost: 80, efficiency: 95, labor: 30 },
    { method: 'Smart Drip', water: 30, cost: 100, efficiency: 98, labor: 10 }
  ];

  const implementationSteps = [
    {
      step: 1,
      title: 'Assess Your Farm',
      description: 'Evaluate soil type, crop requirements, water source, and farm layout',
      duration: '1-2 weeks'
    },
    {
      step: 2,
      title: 'Choose System',
      description: 'Select appropriate irrigation method based on crop, budget, and water availability',
      duration: '1 week'
    },
    {
      step: 3,
      title: 'Design Layout',
      description: 'Plan pipe network, emitter spacing, and valve locations',
      duration: '1-2 weeks'
    },
    {
      step: 4,
      title: 'Installation',
      description: 'Install pipes, emitters, filters, and control systems',
      duration: '2-4 weeks'
    },
    {
      step: 5,
      title: 'Testing & Training',
      description: 'Test system, fix leaks, and train on operation and maintenance',
      duration: '1 week'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">💧 Smart Irrigation Systems</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Save water, reduce costs, and increase yields with modern irrigation technologies 
            and automated systems
          </p>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-xl p-12 text-white text-center mb-12">
          <div className="text-6xl mb-6">💦</div>
          <h2 className="text-3xl font-bold mb-4">Water is Precious - Use it Wisely</h2>
          <p className="text-xl text-blue-50 max-w-3xl mx-auto mb-6">
            Smart irrigation can save 40-70% water while improving crop yields and reducing labor costs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-4xl font-bold mb-2">40-70%</div>
              <p className="text-blue-100">Water Savings</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-4xl font-bold mb-2">20-30%</div>
              <p className="text-blue-100">Yield Increase</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <div className="text-4xl font-bold mb-2">50-60%</div>
              <p className="text-blue-100">Labor Reduction</p>
            </div>
          </div>
        </div>

        {/* Irrigation Methods Comparison */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Irrigation Methods Comparison</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {irrigationMethods.map((method, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6">
                <div className="flex items-center mb-4">
                  <span className="text-5xl mr-4">{method.icon}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{method.name}</h3>
                    <p className="text-sm text-primary-600 font-medium">{method.bestFor}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Efficiency</p>
                    <p className="text-lg font-bold text-blue-600">{method.efficiency}</p>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Water Saving</p>
                    <p className="text-lg font-bold text-green-600">{method.waterSaving}</p>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Cost/Acre</p>
                    <p className="text-sm font-bold text-orange-600">{method.cost}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold text-green-700 mb-2">✓ Advantages:</p>
                  <ul className="space-y-1">
                    {method.pros.map((pro, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start">
                        <span className="text-green-500 mr-2">+</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-semibold text-red-700 mb-2">✗ Disadvantages:</p>
                  <ul className="space-y-1">
                    {method.cons.map((con, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start">
                        <span className="text-red-500 mr-2">-</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Smart Technologies */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Smart Irrigation Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {smartTechnologies.map((tech, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <span className="text-5xl mr-4">{tech.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{tech.tech}</h3>
                    <p className="text-sm text-primary-600 font-medium">{tech.price}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{tech.description}</p>
                
                <div className="bg-primary-50 rounded-lg p-4 mb-4">
                  <p className="text-sm font-semibold text-primary-900 mb-2">How It Works:</p>
                  <p className="text-sm text-primary-800">{tech.howItWorks}</p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-2">Benefits:</p>
                  <ul className="space-y-1">
                    {tech.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start">
                        <span className="text-primary-500 mr-2">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cost-Benefit Comparison Table */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Cost-Benefit Analysis</h2>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Method</th>
                    <th className="px-6 py-4 text-center">Water Use (Relative)</th>
                    <th className="px-6 py-4 text-center">Initial Cost (Relative)</th>
                    <th className="px-6 py-4 text-center">Efficiency %</th>
                    <th className="px-6 py-4 text-center">Labor Requirement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {comparisonData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold text-gray-900">{item.method}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center">
                          <div className="w-full max-w-xs bg-gray-200 rounded-full h-4">
                            <div
                              className="bg-blue-600 h-4 rounded-full"
                              style={{ width: `${item.water}%` }}
                            ></div>
                          </div>
                          <span className="ml-2 text-sm font-medium">{item.water}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center">
                          <div className="w-full max-w-xs bg-gray-200 rounded-full h-4">
                            <div
                              className="bg-orange-600 h-4 rounded-full"
                              style={{ width: `${item.cost}%` }}
                            ></div>
                          </div>
                          <span className="ml-2 text-sm font-medium">{item.cost}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                          {item.efficiency}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center">
                          <div className="w-full max-w-xs bg-gray-200 rounded-full h-4">
                            <div
                              className="bg-purple-600 h-4 rounded-full"
                              style={{ width: `${item.labor}%` }}
                            ></div>
                          </div>
                          <span className="ml-2 text-sm font-medium">{item.labor}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Implementation Steps */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            How to Implement Smart Irrigation
          </h2>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="space-y-6">
              {implementationSteps.map((item) => (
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

        {/* Government Subsidy Info */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-8 text-white mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Government Subsidy Available!</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">💰 PMKSY Scheme</h3>
              <p className="text-primary-50 mb-3">
                Pradhan Mantri Krishi Sinchai Yojana provides subsidy for micro-irrigation
              </p>
              <ul className="space-y-2 text-primary-50">
                <li>✓ 40-55% subsidy for small/marginal farmers</li>
                <li>✓ 35-45% for other farmers</li>
                <li>✓ Additional 10% for SC/ST</li>
                <li>✓ Covers drip and sprinkler systems</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">📋 How to Apply</h3>
              <ol className="space-y-2 text-primary-50 list-decimal list-inside">
                <li>Visit local agriculture office</li>
                <li>Submit land documents and Aadhaar</li>
                <li>Get quotation from approved vendor</li>
                <li>Apply online on state portal</li>
                <li>Receive subsidy after installation</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
            <span className="text-2xl mr-2">💡</span>
            Pro Tips for Smart Irrigation
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Start with a small area and expand gradually</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Regular maintenance prevents costly repairs</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Use filters to prevent emitter clogging</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Monitor soil moisture, not just schedule</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Combine with fertigation for better results</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Keep spare parts for quick repairs</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SmartIrrigation;
