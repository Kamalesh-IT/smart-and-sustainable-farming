import React, { useState } from 'react';
import useTranslation from '../hooks/useTranslation';

const MarketPrices = () => {
  const { t } = useTranslation();
  const [selectedCrop, setSelectedCrop] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');

  // Mock market price data
  const marketData = [
    { id: 1, crop: 'Rice', icon: '🌾', price: 2850, unit: 'quintal', market: 'Delhi', region: 'North', date: '2025-10-14', change: '+5%', trend: 'up' },
    { id: 2, crop: 'Rice', icon: '🌾', price: 2920, unit: 'quintal', market: 'Mumbai', region: 'West', date: '2025-10-14', change: '+3%', trend: 'up' },
    { id: 3, crop: 'Wheat', icon: '🌾', price: 2250, unit: 'quintal', market: 'Punjab', region: 'North', date: '2025-10-14', change: '-2%', trend: 'down' },
    { id: 4, crop: 'Wheat', icon: '🌾', price: 2180, unit: 'quintal', market: 'Madhya Pradesh', region: 'Central', date: '2025-10-14', change: '+1%', trend: 'up' },
    { id: 5, crop: 'Tomato', icon: '🍅', price: 35, unit: 'kg', market: 'Bangalore', region: 'South', date: '2025-10-14', change: '+15%', trend: 'up' },
    { id: 6, crop: 'Tomato', icon: '🍅', price: 42, unit: 'kg', market: 'Chennai', region: 'South', date: '2025-10-14', change: '+20%', trend: 'up' },
    { id: 7, crop: 'Tomato', icon: '🍅', price: 38, unit: 'kg', market: 'Hyderabad', region: 'South', date: '2025-10-14', change: '+12%', trend: 'up' },
    { id: 8, crop: 'Maize', icon: '🌽', price: 1850, unit: 'quintal', market: 'Karnataka', region: 'South', date: '2025-10-14', change: '+4%', trend: 'up' },
    { id: 9, crop: 'Maize', icon: '🌽', price: 1920, unit: 'quintal', market: 'Bihar', region: 'East', date: '2025-10-14', change: '+2%', trend: 'up' },
    { id: 10, crop: 'Potato', icon: '🥔', price: 18, unit: 'kg', market: 'Uttar Pradesh', region: 'North', date: '2025-10-14', change: '-5%', trend: 'down' },
    { id: 11, crop: 'Potato', icon: '🥔', price: 22, unit: 'kg', market: 'West Bengal', region: 'East', date: '2025-10-14', change: '-3%', trend: 'down' },
    { id: 12, crop: 'Onion', icon: '🧅', price: 28, unit: 'kg', market: 'Maharashtra', region: 'West', date: '2025-10-14', change: '+8%', trend: 'up' },
    { id: 13, crop: 'Onion', icon: '🧅', price: 32, unit: 'kg', market: 'Gujarat', region: 'West', date: '2025-10-14', change: '+10%', trend: 'up' },
    { id: 14, crop: 'Cotton', icon: '☁️', price: 6800, unit: 'quintal', market: 'Gujarat', region: 'West', date: '2025-10-14', change: '+6%', trend: 'up' },
    { id: 15, crop: 'Cotton', icon: '☁️', price: 6650, unit: 'quintal', market: 'Telangana', region: 'South', date: '2025-10-14', change: '+4%', trend: 'up' },
    { id: 16, crop: 'Sugarcane', icon: '🎋', price: 320, unit: 'quintal', market: 'Uttar Pradesh', region: 'North', date: '2025-10-14', change: '0%', trend: 'stable' },
    { id: 17, crop: 'Sugarcane', icon: '🎋', price: 335, unit: 'quintal', market: 'Maharashtra', region: 'West', date: '2025-10-14', change: '+2%', trend: 'up' },
    { id: 18, crop: 'Chili', icon: '🌶️', price: 180, unit: 'kg', market: 'Andhra Pradesh', region: 'South', date: '2025-10-14', change: '+12%', trend: 'up' },
    { id: 19, crop: 'Chili', icon: '🌶️', price: 165, unit: 'kg', market: 'Karnataka', region: 'South', date: '2025-10-14', change: '+8%', trend: 'up' },
    { id: 20, crop: 'Banana', icon: '🍌', price: 25, unit: 'dozen', market: 'Tamil Nadu', region: 'South', date: '2025-10-14', change: '+3%', trend: 'up' },
  ];

  const crops = ['All', ...new Set(marketData.map(item => item.crop))];
  const regions = ['All', ...new Set(marketData.map(item => item.region))];

  const filteredData = marketData.filter(item => {
    const matchesCrop = selectedCrop === 'All' || item.crop === selectedCrop;
    const matchesRegion = selectedRegion === 'All' || item.region === selectedRegion;
    return matchesCrop && matchesRegion;
  });

  const getTrendIcon = (trend) => {
    if (trend === 'up') return '📈';
    if (trend === 'down') return '📉';
    return '➡️';
  };

  const getTrendColor = (trend) => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">💰 {t('market.title')}</h1>
          <p className="text-lg text-gray-600">
            {t('market.subtitle')}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            {t('market.lastUpdated')}: {new Date().toLocaleDateString('en-IN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('market.filterByCrop')}
              </label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {crops.map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('market.filterByRegion')}
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {regions.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Price Cards - Mobile View */}
        <div className="grid grid-cols-1 md:hidden gap-4 mb-8">
          {filteredData.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <span className="text-3xl mr-3">{item.icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-900">{item.crop}</h3>
                    <p className="text-sm text-gray-600">{item.market}</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs">
                  {item.region}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-primary-600">
                    ₹{item.price}
                  </p>
                  <p className="text-xs text-gray-500">per {item.unit}</p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold flex items-center ${getTrendColor(item.trend)}`}>
                    <span className="mr-1">{getTrendIcon(item.trend)}</span>
                    {item.change}
                  </p>
                  <p className="text-xs text-gray-500">{item.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Price Table - Desktop View */}
        <div className="hidden md:block bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-primary-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">{t('market.tableHeaders.crop')}</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">{t('market.tableHeaders.market')}</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">{t('market.tableHeaders.region')}</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold">{t('market.tableHeaders.price')}</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold">{t('market.tableHeaders.change')}</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold">{t('market.tableHeaders.date')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{item.icon}</span>
                        <span className="font-medium text-gray-900">{item.crop}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{item.market}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                        {item.region}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div>
                        <p className="text-lg font-bold text-primary-600">₹{item.price}</p>
                        <p className="text-xs text-gray-500">per {item.unit}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`font-semibold flex items-center justify-center ${getTrendColor(item.trend)}`}>
                        <span className="mr-1">{getTrendIcon(item.trend)}</span>
                        {item.change}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                      {item.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-500 text-lg">{t('market.noResults')}</p>
          </div>
        )}

        {/* Market Insights */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
            <div className="text-3xl mb-3">📈</div>
            <h3 className="text-2xl font-bold mb-2">{t('market.insights.trendingUp')}</h3>
            <p className="text-green-50">{t('market.insights.trendingUpDesc')}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
            <div className="text-3xl mb-3">💡</div>
            <h3 className="text-2xl font-bold mb-2">{t('market.insights.marketTip')}</h3>
            <p className="text-blue-50">{t('market.insights.marketTipDesc')}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="text-2xl font-bold mb-2">{t('market.insights.priceAlert')}</h3>
            <p className="text-purple-50">{t('market.insights.priceAlertDesc')}</p>
          </div>
        </div>

        {/* Information Box */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center text-lg">
            <span className="text-2xl mr-2">ℹ️</span>
            {t('market.aboutPrices')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
            <div>
              <p className="mb-2">
                <strong>{t('market.priceInfo.note')}:</strong> {t('market.priceInfo.noteDesc')}
              </p>
              <p>
                <strong>{t('market.priceInfo.dataSource')}:</strong> {t('market.priceInfo.dataSourceDesc')} <a href="https://agmarknet.gov.in/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">{t('market.priceInfo.agmarknet')}</a> or eNAM portal.
              </p>
            </div>
            <div>
              <p className="mb-2">
                <strong>{t('market.priceInfo.tip')}:</strong> {t('market.priceInfo.tipDesc')}
              </p>
              <p>
                <strong>{t('market.priceInfo.contact')}:</strong> {t('market.priceInfo.contactDesc')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketPrices;
