import React, { useState, useEffect } from 'react';

const IoTDashboard = () => {
  const [sensorData, setSensorData] = useState({
    soilMoisture: 65,
    temperature: 28,
    humidity: 72,
    lightIntensity: 85,
    phLevel: 6.8,
    nitrogen: 45,
    phosphorus: 38,
    potassium: 52
  });

  const [history, setHistory] = useState([
    { time: '00:00', moisture: 62, temp: 26, humidity: 70 },
    { time: '04:00', moisture: 58, temp: 24, humidity: 75 },
    { time: '08:00', moisture: 55, temp: 28, humidity: 68 },
    { time: '12:00', moisture: 52, temp: 32, humidity: 60 },
    { time: '16:00', moisture: 60, temp: 30, humidity: 65 },
    { time: '20:00', moisture: 65, temp: 28, humidity: 72 }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(prev => ({
        soilMoisture: Math.max(0, Math.min(100, prev.soilMoisture + (Math.random() - 0.5) * 5)),
        temperature: Math.max(15, Math.min(45, prev.temperature + (Math.random() - 0.5) * 2)),
        humidity: Math.max(30, Math.min(100, prev.humidity + (Math.random() - 0.5) * 3)),
        lightIntensity: Math.max(0, Math.min(100, prev.lightIntensity + (Math.random() - 0.5) * 5)),
        phLevel: Math.max(4, Math.min(9, prev.phLevel + (Math.random() - 0.5) * 0.2)),
        nitrogen: Math.max(0, Math.min(100, prev.nitrogen + (Math.random() - 0.5) * 3)),
        phosphorus: Math.max(0, Math.min(100, prev.phosphorus + (Math.random() - 0.5) * 3)),
        potassium: Math.max(0, Math.min(100, prev.potassium + (Math.random() - 0.5) * 3))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatus = (value, min, max, optimal) => {
    if (value >= optimal[0] && value <= optimal[1]) return { text: 'Optimal', color: 'text-green-600', bg: 'bg-green-50' };
    if (value < min || value > max) return { text: 'Critical', color: 'text-red-600', bg: 'bg-red-50' };
    return { text: 'Warning', color: 'text-yellow-600', bg: 'bg-yellow-50' };
  };

  const sensors = [
    {
      name: 'Soil Moisture',
      value: sensorData.soilMoisture.toFixed(1),
      unit: '%',
      icon: '💧',
      status: getStatus(sensorData.soilMoisture, 20, 80, [40, 70]),
      optimal: '40-70%',
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Temperature',
      value: sensorData.temperature.toFixed(1),
      unit: '°C',
      icon: '🌡️',
      status: getStatus(sensorData.temperature, 15, 40, [20, 35]),
      optimal: '20-35°C',
      color: 'from-orange-500 to-orange-600'
    },
    {
      name: 'Humidity',
      value: sensorData.humidity.toFixed(1),
      unit: '%',
      icon: '💨',
      status: getStatus(sensorData.humidity, 30, 90, [50, 80]),
      optimal: '50-80%',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      name: 'Light Intensity',
      value: sensorData.lightIntensity.toFixed(1),
      unit: '%',
      icon: '☀️',
      status: getStatus(sensorData.lightIntensity, 0, 100, [60, 90]),
      optimal: '60-90%',
      color: 'from-yellow-500 to-yellow-600'
    }
  ];

  const nutrients = [
    {
      name: 'pH Level',
      value: sensorData.phLevel.toFixed(1),
      unit: '',
      icon: '⚗️',
      status: getStatus(sensorData.phLevel, 4, 9, [6, 7.5]),
      optimal: '6.0-7.5',
      max: 14
    },
    {
      name: 'Nitrogen (N)',
      value: sensorData.nitrogen.toFixed(0),
      unit: 'ppm',
      icon: '🌿',
      status: getStatus(sensorData.nitrogen, 0, 100, [40, 60]),
      optimal: '40-60 ppm',
      max: 100
    },
    {
      name: 'Phosphorus (P)',
      value: sensorData.phosphorus.toFixed(0),
      unit: 'ppm',
      icon: '🌸',
      status: getStatus(sensorData.phosphorus, 0, 100, [30, 50]),
      optimal: '30-50 ppm',
      max: 100
    },
    {
      name: 'Potassium (K)',
      value: sensorData.potassium.toFixed(0),
      unit: 'ppm',
      icon: '💪',
      status: getStatus(sensorData.potassium, 0, 100, [40, 60]),
      optimal: '40-60 ppm',
      max: 100
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">📡 IoT Dashboard</h1>
              <p className="text-lg text-gray-600">Real-time monitoring of your farm sensors</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Live Updates</span>
            </div>
          </div>
        </div>

        {/* Environmental Sensors */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Environmental Conditions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sensors.map((sensor, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className={`bg-gradient-to-r ${sensor.color} p-4 text-white`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-3xl">{sensor.icon}</span>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${sensor.status.bg} ${sensor.status.color}`}>
                      {sensor.status.text}
                    </span>
                  </div>
                  <h3 className="text-sm font-medium mb-1">{sensor.name}</h3>
                  <p className="text-3xl font-bold">
                    {sensor.value}<span className="text-lg ml-1">{sensor.unit}</span>
                  </p>
                </div>
                <div className="p-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Optimal Range:</span>
                    <span className="font-semibold text-gray-900">{sensor.optimal}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`bg-gradient-to-r ${sensor.color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${sensor.value}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soil Nutrients */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Soil Nutrient Levels</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {nutrients.map((nutrient, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{nutrient.icon}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${nutrient.status.bg} ${nutrient.status.color}`}>
                    {nutrient.status.text}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{nutrient.name}</h3>
                <p className="text-3xl font-bold text-gray-900 mb-1">
                  {nutrient.value}<span className="text-lg ml-1">{nutrient.unit}</span>
                </p>
                <p className="text-xs text-gray-600 mb-3">Optimal: {nutrient.optimal}</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(parseFloat(nutrient.value) / nutrient.max) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historical Data Chart */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">24-Hour Trends</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Moisture %</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Temp °C</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Humidity %</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {history.map((record, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{record.time}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">{record.moisture}%</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">{record.temp}°C</td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700">{record.humidity}%</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        Normal
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">🔔 Active Alerts</h3>
            <div className="space-y-3">
              {sensorData.soilMoisture < 40 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="font-semibold text-yellow-900 mb-1">Low Soil Moisture</p>
                  <p className="text-sm text-yellow-700">Consider irrigation soon</p>
                </div>
              )}
              {sensorData.temperature > 35 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="font-semibold text-red-900 mb-1">High Temperature</p>
                  <p className="text-sm text-red-700">Provide shade or increase watering</p>
                </div>
              )}
              {sensorData.phLevel < 6 || sensorData.phLevel > 7.5 && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <p className="font-semibold text-orange-900 mb-1">pH Level Alert</p>
                  <p className="text-sm text-orange-700">Adjust soil pH for optimal growth</p>
                </div>
              )}
              {sensorData.soilMoisture >= 40 && sensorData.temperature <= 35 && (sensorData.phLevel >= 6 && sensorData.phLevel <= 7.5) && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <p className="font-semibold text-green-900 mb-1">✓ All Systems Normal</p>
                  <p className="text-sm text-green-700">Your farm conditions are optimal</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">💡 Smart Recommendations</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-primary-500 mr-2 mt-1">✓</span>
                <span className="text-gray-700">Soil moisture is optimal for current crop stage</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-2 mt-1">✓</span>
                <span className="text-gray-700">Temperature suitable for photosynthesis</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-2 mt-1">✓</span>
                <span className="text-gray-700">Consider adding nitrogen-rich fertilizer</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-2 mt-1">✓</span>
                <span className="text-gray-700">Light intensity perfect for current season</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IoTDashboard;
