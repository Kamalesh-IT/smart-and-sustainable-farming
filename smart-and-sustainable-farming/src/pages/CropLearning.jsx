import React, { useState } from 'react';
import useTranslation from '../hooks/useTranslation';

const CropLearning = () => {
  const { t } = useTranslation();
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const crops = [
    {
      id: 1,
      name: 'Rice',
      icon: '🌾',
      category: 'Grains',
      details: {
        soil: 'Clay or loamy soil with good water retention',
        water: 'High water requirement (1500-2000mm annually)',
        fertilizer: 'NPK ratio 4:2:1, organic compost',
        climate: 'Tropical and subtropical, 20-35°C',
        pestControl: 'Integrated pest management, neem-based pesticides',
        harvesting: '120-150 days after sowing, when grains turn golden',
        tips: 'Maintain standing water during growing season, proper drainage during maturity'
      }
    },
    {
      id: 2,
      name: 'Wheat',
      icon: '🌾',
      category: 'Grains',
      details: {
        soil: 'Well-drained loamy soil, pH 6.0-7.5',
        water: 'Moderate water requirement (450-650mm)',
        fertilizer: 'NPK ratio 4:2:1, apply in split doses',
        climate: 'Cool season crop, 15-25°C optimal',
        pestControl: 'Crop rotation, resistant varieties, timely sowing',
        harvesting: '120-150 days, when moisture content is 20-25%',
        tips: 'Avoid waterlogging, ensure proper seed bed preparation'
      }
    },
    {
      id: 3,
      name: 'Tomato',
      icon: '🍅',
      category: 'Vegetables',
      details: {
        soil: 'Well-drained sandy loam, pH 6.0-7.0',
        water: 'Regular watering, drip irrigation recommended',
        fertilizer: 'High potassium and phosphorus, organic matter',
        climate: 'Warm season crop, 20-30°C',
        pestControl: 'Mulching, companion planting, organic sprays',
        harvesting: '60-80 days after transplanting, pick when fully colored',
        tips: 'Stake plants for support, prune suckers for better yield'
      }
    },
    {
      id: 4,
      name: 'Maize (Corn)',
      icon: '🌽',
      category: 'Grains',
      details: {
        soil: 'Deep, well-drained fertile soil',
        water: 'Moderate to high (500-800mm)',
        fertilizer: 'High nitrogen requirement, NPK 4:2:1',
        climate: 'Warm weather crop, 21-27°C',
        pestControl: 'Crop rotation, resistant hybrids, biological control',
        harvesting: '90-120 days, when kernels are firm and milky',
        tips: 'Plant in blocks for better pollination, hill up soil around base'
      }
    },
    {
      id: 5,
      name: 'Potato',
      icon: '🥔',
      category: 'Vegetables',
      details: {
        soil: 'Loose, well-drained sandy loam, pH 5.0-6.5',
        water: 'Regular moisture, avoid waterlogging',
        fertilizer: 'High potassium, organic compost',
        climate: 'Cool season crop, 15-20°C',
        pestControl: 'Certified seed, crop rotation, early blight management',
        harvesting: '90-120 days, when foliage dies back',
        tips: 'Hill soil around plants, harvest on dry days'
      }
    },
    {
      id: 6,
      name: 'Cotton',
      icon: '☁️',
      category: 'Cash Crops',
      details: {
        soil: 'Deep, well-drained black or alluvial soil',
        water: 'Moderate (700-1300mm), critical at flowering',
        fertilizer: 'Balanced NPK, micronutrients important',
        climate: 'Warm climate, 21-30°C, 200 frost-free days',
        pestControl: 'IPM, Bt cotton varieties, pheromone traps',
        harvesting: '150-180 days, pick when bolls open fully',
        tips: 'Multiple pickings for quality, proper spacing essential'
      }
    },
    {
      id: 7,
      name: 'Sugarcane',
      icon: '🎋',
      category: 'Cash Crops',
      details: {
        soil: 'Deep, well-drained loamy soil',
        water: 'High water requirement (1500-2500mm)',
        fertilizer: 'High nitrogen and potassium',
        climate: 'Tropical, 20-35°C',
        pestControl: 'Healthy seed cane, crop rotation, biological control',
        harvesting: '10-18 months, when sugar content is maximum',
        tips: 'Proper earthing up, timely irrigation critical'
      }
    },
    {
      id: 8,
      name: 'Banana',
      icon: '🍌',
      category: 'Fruits',
      details: {
        soil: 'Rich, well-drained loamy soil, pH 6.0-7.5',
        water: 'High water requirement, consistent moisture',
        fertilizer: 'High potassium, organic mulch',
        climate: 'Tropical, 15-35°C, high humidity',
        pestControl: 'Disease-free planting material, proper drainage',
        harvesting: '9-12 months, when fruits are full and rounded',
        tips: 'Remove dead leaves, protect from strong winds'
      }
    },
    {
      id: 9,
      name: 'Mango',
      icon: '🥭',
      category: 'Fruits',
      details: {
        soil: 'Well-drained deep loamy soil',
        water: 'Moderate, reduce during flowering',
        fertilizer: 'Balanced NPK, organic manure',
        climate: 'Tropical and subtropical, 24-30°C',
        pestControl: 'Pruning, fruit bagging, organic sprays',
        harvesting: '3-6 months after flowering, based on variety',
        tips: 'Proper pruning for canopy management, mulching beneficial'
      }
    },
    {
      id: 10,
      name: 'Onion',
      icon: '🧅',
      category: 'Vegetables',
      details: {
        soil: 'Well-drained sandy loam, pH 6.0-7.0',
        water: 'Regular irrigation, reduce before harvesting',
        fertilizer: 'High nitrogen initially, then potassium',
        climate: 'Cool season crop, 13-24°C',
        pestControl: 'Crop rotation, proper spacing, resistant varieties',
        harvesting: '90-120 days, when tops fall over',
        tips: 'Cure bulbs before storage, avoid overhead irrigation'
      }
    },
    {
      id: 11,
      name: 'Chili Pepper',
      icon: '🌶️',
      category: 'Vegetables',
      details: {
        soil: 'Well-drained loamy soil, rich in organic matter',
        water: 'Regular watering, drip irrigation ideal',
        fertilizer: 'Balanced NPK, calcium for fruit development',
        climate: 'Warm season crop, 20-30°C',
        pestControl: 'Mulching, companion planting, neem oil',
        harvesting: '60-90 days, pick when desired color is achieved',
        tips: 'Avoid water stress during flowering, stake tall varieties'
      }
    },
    {
      id: 12,
      name: 'Cabbage',
      icon: '🥬',
      category: 'Vegetables',
      details: {
        soil: 'Heavy, moisture-retentive soil, pH 6.0-7.5',
        water: 'Consistent moisture throughout growth',
        fertilizer: 'High nitrogen, adequate boron',
        climate: 'Cool season crop, 15-20°C',
        pestControl: 'Row covers, crop rotation, Bt spray for caterpillars',
        harvesting: '70-120 days, when heads are firm',
        tips: 'Protect from extreme heat, ensure adequate spacing'
      }
    }
  ];

  const categories = [t('crops.categories.all'), ...new Set(crops.map(crop => crop.category))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredCrops = crops.filter(crop => {
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || crop.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('crops.title')}</h1>
          <p className="text-lg text-gray-600">
            {t('crops.subtitle')}
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder={t('crops.searchPlaceholder')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <svg
              className="absolute left-4 top-3.5 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-primary-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Crops Grid */}
        {!selectedCrop ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCrops.map(crop => (
              <div
                key={crop.id}
                onClick={() => setSelectedCrop(crop)}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer overflow-hidden group"
              >
                <div className="p-6 text-center">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                    {crop.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{crop.name}</h3>
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                    {crop.category}
                  </span>
                  <p className="mt-4 text-primary-600 font-medium">{t('crops.clickToLearn')}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Crop Details */
          <div className="bg-white rounded-lg shadow-lg p-8">
            <button
              onClick={() => setSelectedCrop(null)}
              className="mb-6 flex items-center text-primary-600 hover:text-primary-700 font-medium"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t('crops.backToCrops')}
            </button>

            <div className="text-center mb-8">
              <div className="text-8xl mb-4">{selectedCrop.icon}</div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedCrop.name}</h2>
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full">
                {selectedCrop.category}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border-l-4 border-primary-500 pl-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">🌱 {t('crops.sections.soilRequirements')}</h3>
                <p className="text-gray-700">{selectedCrop.details.soil}</p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">💧 {t('crops.sections.waterNeeds')}</h3>
                <p className="text-gray-700">{selectedCrop.details.water}</p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">🌿 {t('crops.sections.fertilizer')}</h3>
                <p className="text-gray-700">{selectedCrop.details.fertilizer}</p>
              </div>

              <div className="border-l-4 border-yellow-500 pl-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">🌡️ {t('crops.sections.climateConditions')}</h3>
                <p className="text-gray-700">{selectedCrop.details.climate}</p>
              </div>

              <div className="border-l-4 border-red-500 pl-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">🐛 {t('crops.sections.pestControl')}</h3>
                <p className="text-gray-700">{selectedCrop.details.pestControl}</p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">✂️ {t('crops.sections.harvesting')}</h3>
                <p className="text-gray-700">{selectedCrop.details.harvesting}</p>
              </div>
            </div>

            <div className="mt-6 bg-primary-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                <span className="text-2xl mr-2">💡</span>
                {t('crops.sections.proTips')}
              </h3>
              <p className="text-gray-700">{selectedCrop.details.tips}</p>
            </div>
          </div>
        )}

        {filteredCrops.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">{t('crops.noResults')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CropLearning;
