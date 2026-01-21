import React, { useState } from 'react';

const AnalyticsDashboard = () => {
  const [selectedCrop, setSelectedCrop] = useState('Rice');
  const [selectedSeason, setSelectedSeason] = useState('Kharif 2025');

  const stats = [
    { label: 'Total Area', value: '25 acres', icon: '🌾', color: 'bg-blue-500' },
    { label: 'Crop Yield', value: '45 quintals/acre', icon: '📊', color: 'bg-green-500' },
    { label: 'Water Used', value: '12,500 L/acre', icon: '💧', color: 'bg-cyan-500' },
    { label: 'Fertilizer Efficiency', value: '85%', icon: '🧪', color: 'bg-purple-500' }
  ];

  const cropData = {
    Rice: { yield: 45, water: 12500, fertilizer: 85, cost: 25000, revenue: 65000 },
    Wheat: { yield: 38, water: 8500, fertilizer: 78, cost: 22000, revenue: 55000 },
    Cotton: { yield: 22, water: 9500, fertilizer: 82, cost: 28000, revenue: 72000 },
    Sugarcane: { yield: 650, water: 18000, fertilizer: 88, cost: 45000, revenue: 95000 }
  };

  const monthlyData = [
    { month: 'Jan', yield: 35, water: 10000, cost: 20000 },
    { month: 'Feb', yield: 38, water: 11000, cost: 22000 },
    { month: 'Mar', yield: 42, water: 12000, cost: 24000 },
    { month: 'Apr', yield: 45, water: 13000, cost: 25000 },
    { month: 'May', yield: 48, water: 14000, cost: 26000 },
    { month: 'Jun', yield: 50, water: 15000, cost: 27000 }
  ];

  const current = cropData[selectedCrop];
  const profit = current.revenue - current.cost;
  const profitMargin = ((profit / current.revenue) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📊 Analytics Dashboard</h1>
          <p className="text-lg text-gray-600">Track your farm performance and make data-driven decisions</p>
        </div>

        <div className="mb-6 flex flex-wrap gap-4">
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option>Rice</option>
            <option>Wheat</option>
            <option>Cotton</option>
            <option>Sugarcane</option>
          </select>
          <select
            value={selectedSeason}
            onChange={(e) => setSelectedSeason(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option>Kharif 2025</option>
            <option>Rabi 2024-25</option>
            <option>Zaid 2025</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Crop Performance - {selectedCrop}</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700">Yield Efficiency</span>
                  <span className="font-semibold">{current.yield} quintals/acre</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700">Water Efficiency</span>
                  <span className="font-semibold">{current.water} L/acre</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-blue-500 h-3 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-700">Fertilizer Efficiency</span>
                  <span className="font-semibold">{current.fertilizer}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-purple-500 h-3 rounded-full" style={{ width: `${current.fertilizer}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Financial Overview</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                <span className="text-gray-700">Total Cost</span>
                <span className="text-2xl font-bold text-blue-600">₹{current.cost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                <span className="text-gray-700">Total Revenue</span>
                <span className="text-2xl font-bold text-green-600">₹{current.revenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-primary-50 rounded-lg">
                <span className="text-gray-700">Net Profit</span>
                <span className="text-2xl font-bold text-primary-600">₹{profit.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-yellow-50 rounded-lg">
                <span className="text-gray-700">Profit Margin</span>
                <span className="text-2xl font-bold text-yellow-600">{profitMargin}%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Monthly Trends</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Month</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Yield</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Water Usage</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {monthlyData.map((data, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{data.month}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">{data.yield} quintals</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">{data.water} L</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">₹{data.cost.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-6 text-white">
            <div className="text-4xl mb-3">🌱</div>
            <h4 className="text-lg font-semibold mb-2">Crop Health</h4>
            <p className="text-3xl font-bold mb-2">Excellent</p>
            <p className="text-green-100 text-sm">No major issues detected</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
            <div className="text-4xl mb-3">💧</div>
            <h4 className="text-lg font-semibold mb-2">Water Status</h4>
            <p className="text-3xl font-bold mb-2">Optimal</p>
            <p className="text-blue-100 text-sm">Moisture levels good</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
            <div className="text-4xl mb-3">🌡️</div>
            <h4 className="text-lg font-semibold mb-2">Weather Alert</h4>
            <p className="text-3xl font-bold mb-2">Clear</p>
            <p className="text-purple-100 text-sm">No warnings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
