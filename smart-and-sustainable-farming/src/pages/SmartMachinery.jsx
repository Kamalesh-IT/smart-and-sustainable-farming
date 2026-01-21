import React from 'react';

const SmartMachinery = () => {
  const machinery = [
    {
      id: 1,
      name: 'Agricultural Drones',
      icon: '🚁',
      category: 'Aerial Technology',
      price: '₹50,000 - 5,00,000',
      uses: ['Crop monitoring', 'Pesticide spraying', 'Field mapping', 'Yield estimation'],
      benefits: 'Covers large areas quickly, reduces labor, precise application',
      roi: '2-3 years',
      subsidy: 'Up to 50% under various schemes'
    },
    {
      id: 2,
      name: 'Smart Tractors',
      icon: '🚜',
      category: 'Heavy Machinery',
      price: '₹5,00,000 - 20,00,000',
      uses: ['GPS-guided plowing', 'Auto-steering', 'Variable rate application', 'Data logging'],
      benefits: 'Precision farming, fuel savings, reduced overlap, increased efficiency',
      roi: '5-7 years',
      subsidy: 'Bank loans available, some state subsidies'
    },
    {
      id: 3,
      name: 'Combine Harvesters',
      icon: '🌾',
      category: 'Harvesting',
      price: '₹15,00,000 - 40,00,000',
      uses: ['Wheat harvesting', 'Rice harvesting', 'Grain threshing', 'Cleaning'],
      benefits: 'Fast harvesting, reduces grain loss, saves labor costs',
      roi: '4-6 years',
      subsidy: 'Custom hiring centers supported by govt'
    },
    {
      id: 4,
      name: 'Seed Drill Machines',
      icon: '🌱',
      category: 'Sowing',
      price: '₹30,000 - 2,00,000',
      uses: ['Precise seed placement', 'Uniform depth', 'Row spacing', 'Fertilizer application'],
      benefits: 'Saves seeds, uniform germination, better yields',
      roi: '1-2 years',
      subsidy: '40-50% subsidy available'
    },
    {
      id: 5,
      name: 'IoT Soil Sensors',
      icon: '📡',
      category: 'Monitoring',
      price: '₹5,000 - 50,000',
      uses: ['Soil moisture monitoring', 'pH measurement', 'Temperature tracking', 'NPK levels'],
      benefits: 'Real-time data, optimized irrigation, prevents over-watering',
      roi: '1 year',
      subsidy: 'Some state schemes available'
    },
    {
      id: 6,
      name: 'Automated Sprayers',
      icon: '💦',
      category: 'Spraying',
      price: '₹40,000 - 3,00,000',
      uses: ['Pesticide application', 'Fertilizer spraying', 'Herbicide application', 'Uniform coverage'],
      benefits: 'Reduces chemical waste, uniform application, saves time',
      roi: '2-3 years',
      subsidy: 'Available under SMAM scheme'
    },
    {
      id: 7,
      name: 'Weather Stations',
      icon: '🌦️',
      category: 'Monitoring',
      price: '₹20,000 - 1,00,000',
      uses: ['Temperature monitoring', 'Humidity tracking', 'Rainfall measurement', 'Wind speed'],
      benefits: 'Better planning, disease prediction, irrigation scheduling',
      roi: '2 years',
      subsidy: 'Available in some regions'
    },
    {
      id: 8,
      name: 'Laser Land Levelers',
      icon: '📏',
      category: 'Land Preparation',
      price: '₹2,00,000 - 5,00,000',
      uses: ['Precision leveling', 'Water management', 'Uniform irrigation', 'Drainage improvement'],
      benefits: 'Saves water 25-30%, increases yield, reduces seeds',
      roi: '3-4 years',
      subsidy: '40-50% subsidy available'
    },
    {
      id: 9,
      name: 'Rotavators',
      icon: '⚙️',
      category: 'Tillage',
      price: '₹50,000 - 2,00,000',
      uses: ['Soil preparation', 'Mixing crop residue', 'Breaking clods', 'Seedbed preparation'],
      benefits: 'Saves time, better soil structure, one-pass operation',
      roi: '2-3 years',
      subsidy: '40% subsidy under SMAM'
    },
    {
      id: 10,
      name: 'Crop Monitoring Robots',
      icon: '🤖',
      category: 'AI/Robotics',
      price: '₹2,00,000 - 10,00,000',
      uses: ['Plant health monitoring', 'Pest detection', 'Weed identification', 'Data collection'],
      benefits: 'Early problem detection, reduces manual inspection, AI-powered insights',
      roi: '3-5 years',
      subsidy: 'Limited availability'
    },
    {
      id: 11,
      name: 'Mulch Laying Machines',
      icon: '🍃',
      category: 'Mulching',
      price: '₹40,000 - 1,50,000',
      uses: ['Plastic mulch laying', 'Drip tape installation', 'Bed formation', 'Uniform coverage'],
      benefits: 'Saves labor, weed control, moisture retention',
      roi: '2 years',
      subsidy: 'Available in some states'
    },
    {
      id: 12,
      name: 'Solar Water Pumps',
      icon: '☀️',
      category: 'Irrigation',
      price: '₹1,00,000 - 4,00,000',
      uses: ['Water pumping', 'Irrigation', 'Off-grid operation', 'Low maintenance'],
      benefits: 'No electricity cost, eco-friendly, reliable, long life',
      roi: '4-5 years',
      subsidy: '60-90% subsidy under KUSUM'
    }
  ];

  const categories = ['All', ...new Set(machinery.map(m => m.category))];
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredMachinery = selectedCategory === 'All'
    ? machinery
    : machinery.filter(m => m.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🚜 Smart Farm Machinery</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore modern agricultural machinery and equipment that can transform your farming operations 
            with automation, precision, and efficiency
          </p>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-lg shadow-xl p-12 text-white text-center mb-12">
          <div className="text-6xl mb-6">⚙️</div>
          <h2 className="text-3xl font-bold mb-4">Mechanize Your Farm for Better Productivity</h2>
          <p className="text-xl text-indigo-50 max-w-3xl mx-auto">
            Modern machinery reduces labor costs by 50-70%, increases efficiency, and enables precision farming
          </p>
        </div>

        {/* Category Filter */}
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

        {/* Machinery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredMachinery.map((machine) => (
            <div key={machine.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-5xl">{machine.icon}</span>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                  {machine.category}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{machine.name}</h3>
              <p className="text-sm text-primary-600 font-semibold mb-4">{machine.price}</p>
              
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Uses:</p>
                  <ul className="space-y-1">
                    {machine.uses.map((use, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-start">
                        <span className="text-primary-500 mr-2">•</span>
                        <span>{use}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-sm font-semibold text-green-900 mb-1">Benefits:</p>
                  <p className="text-sm text-green-800">{machine.benefits}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-blue-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-600">ROI Period</p>
                    <p className="text-sm font-bold text-blue-900">{machine.roi}</p>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-600">Subsidy</p>
                    <p className="text-xs font-bold text-orange-900">{machine.subsidy}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subsidy Information */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-8 text-white mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">Government Subsidies & Schemes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">🏛️ SMAM Scheme</h3>
              <p className="text-primary-50 mb-3">
                Sub-Mission on Agricultural Mechanization
              </p>
              <ul className="space-y-2 text-primary-50 text-sm">
                <li>✓ 40-50% subsidy for individuals</li>
                <li>✓ 80% for Custom Hiring Centers</li>
                <li>✓ Covers tractors, harvesters, etc.</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">☀️ KUSUM Scheme</h3>
              <p className="text-primary-50 mb-3">
                Solar pump subsidy program
              </p>
              <ul className="space-y-2 text-primary-50 text-sm">
                <li>✓ 60-90% subsidy on solar pumps</li>
                <li>✓ No electricity bills</li>
                <li>✓ 25 years warranty</li>
              </ul>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-bold mb-3">🏦 Bank Loans</h3>
              <p className="text-primary-50 mb-3">
                Easy financing options
              </p>
              <ul className="space-y-2 text-primary-50 text-sm">
                <li>✓ Low interest rates (7-9%)</li>
                <li>✓ Up to 5-7 years repayment</li>
                <li>✓ Minimal documentation</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Custom Hiring Centers */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Can't Afford? Try Custom Hiring Centers!
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">What are CHCs?</h3>
              <p className="text-gray-600 mb-4">
                Custom Hiring Centers (CHCs) are service providers that rent out farm machinery 
                at affordable rates. You can use expensive equipment without buying them.
              </p>
              <div className="bg-primary-50 rounded-lg p-4">
                <p className="font-semibold text-primary-900 mb-2">Benefits:</p>
                <ul className="space-y-2 text-primary-800 text-sm">
                  <li>✓ No capital investment needed</li>
                  <li>✓ Pay only for usage</li>
                  <li>✓ Access to latest equipment</li>
                  <li>✓ No maintenance costs</li>
                  <li>✓ Professional operators available</li>
                </ul>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Typical Rental Rates</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Tractor (per hour)</span>
                  <span className="font-bold text-gray-900">₹400-600</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Combine Harvester (per acre)</span>
                  <span className="font-bold text-gray-900">₹1,500-2,500</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Rotavator (per acre)</span>
                  <span className="font-bold text-gray-900">₹800-1,200</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Seed Drill (per acre)</span>
                  <span className="font-bold text-gray-900">₹300-500</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Drone Spraying (per acre)</span>
                  <span className="font-bold text-gray-900">₹200-400</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-lg">
            <span className="text-2xl mr-2">💡</span>
            Tips for Buying Farm Machinery
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Calculate ROI before purchasing expensive equipment</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Check for government subsidies and apply in advance</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Buy from authorized dealers for warranty and service</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Consider forming farmer groups to share machinery costs</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Get proper training before operating complex machinery</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2 mt-1">✓</span>
              <span>Regular maintenance extends equipment life significantly</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SmartMachinery;
