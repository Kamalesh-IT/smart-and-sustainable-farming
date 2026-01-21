import React from 'react';
import useTranslation from '../hooks/useTranslation';

const TechnologyHub = () => {
  const { t } = useTranslation();
  const technologies = [
    {
      id: 1,
      name: 'IoT Sensors',
      icon: '📡',
      description: 'Monitor soil moisture, temperature, humidity, and crop health in real-time with connected sensors.',
      benefits: [
        'Real-time data collection',
        'Automated alerts and notifications',
        'Precise resource management',
        'Reduced manual monitoring'
      ],
      learnMore: 'https://en.wikipedia.org/wiki/Internet_of_things'
    },
    {
      id: 2,
      name: 'Agricultural Drones',
      icon: '🚁',
      description: 'Use aerial imaging and precision spraying to monitor crops, assess health, and apply treatments efficiently.',
      benefits: [
        'Aerial crop surveillance',
        'Precision pesticide application',
        'Field mapping and analysis',
        'Time and labor savings'
      ],
      learnMore: 'https://en.wikipedia.org/wiki/Agricultural_drone'
    },
    {
      id: 3,
      name: 'Smart Irrigation',
      icon: '💧',
      description: 'Automated irrigation systems that optimize water usage based on soil moisture, weather forecasts, and crop needs.',
      benefits: [
        'Water conservation (up to 50%)',
        'Reduced water costs',
        'Improved crop health',
        'Remote control and scheduling'
      ],
      learnMore: 'https://en.wikipedia.org/wiki/Drip_irrigation'
    },
    {
      id: 4,
      name: 'Weather Monitoring Apps',
      icon: '🌦️',
      description: 'Get hyperlocal weather forecasts, rainfall predictions, and climate data to plan farming activities.',
      benefits: [
        'Accurate weather predictions',
        'Frost and storm warnings',
        'Optimal planting schedules',
        'Risk management'
      ],
      learnMore: 'https://www.weather.gov/'
    },
    {
      id: 5,
      name: 'AI Crop Monitoring',
      icon: '🤖',
      description: 'Artificial intelligence analyzes crop images to detect diseases, pests, and nutrient deficiencies early.',
      benefits: [
        'Early disease detection',
        'Pest identification',
        'Yield prediction',
        'Treatment recommendations'
      ],
      learnMore: 'https://en.wikipedia.org/wiki/Precision_agriculture'
    },
    {
      id: 6,
      name: 'Soil Testing Kits',
      icon: '🧪',
      description: 'Digital soil testing devices provide instant analysis of pH, nutrients, and organic matter content.',
      benefits: [
        'Instant soil analysis',
        'Nutrient management',
        'pH monitoring',
        'Fertilizer optimization'
      ],
      learnMore: 'https://en.wikipedia.org/wiki/Soil_test'
    },
    {
      id: 7,
      name: 'Farm Management Software',
      icon: '💻',
      description: 'Comprehensive platforms to manage operations, track expenses, monitor inventory, and analyze profitability.',
      benefits: [
        'Centralized data management',
        'Financial tracking',
        'Inventory management',
        'Performance analytics'
      ],
      learnMore: 'https://en.wikipedia.org/wiki/Farm_management'
    },
    {
      id: 8,
      name: 'Automated Machinery',
      icon: '🚜',
      description: 'Self-driving tractors and harvesters with GPS guidance for precise planting, spraying, and harvesting.',
      benefits: [
        'Precision farming',
        'Reduced labor costs',
        '24/7 operation capability',
        'Consistent quality'
      ],
      learnMore: 'https://en.wikipedia.org/wiki/Agricultural_robot'
    },
    {
      id: 9,
      name: 'Vertical Farming Systems',
      icon: '🏢',
      description: 'Indoor farming with controlled environment agriculture, LED lighting, and hydroponic systems.',
      benefits: [
        'Year-round production',
        'Space efficiency',
        'Water conservation',
        'No pesticide use'
      ],
      learnMore: 'https://en.wikipedia.org/wiki/Vertical_farming'
    },
    {
      id: 10,
      name: 'Blockchain Traceability',
      icon: '🔗',
      description: 'Track produce from farm to consumer, ensuring transparency and building trust in the supply chain.',
      benefits: [
        'Supply chain transparency',
        'Quality assurance',
        'Fair pricing',
        'Consumer trust'
      ],
      learnMore: 'https://en.wikipedia.org/wiki/Blockchain'
    },
    {
      id: 11,
      name: 'Solar-Powered Equipment',
      icon: '☀️',
      description: 'Renewable energy solutions for irrigation pumps, lighting, and other farm equipment.',
      benefits: [
        'Reduced energy costs',
        'Environmental sustainability',
        'Energy independence',
        'Low maintenance'
      ],
      learnMore: 'https://en.wikipedia.org/wiki/Solar_power'
    },
    {
      id: 12,
      name: 'Mobile Apps for Farmers',
      icon: '📱',
      description: 'Smartphone applications providing market prices, expert advice, weather updates, and community support.',
      benefits: [
        'Market price information',
        'Expert consultation',
        'Community networking',
        'Government scheme updates'
      ],
      learnMore: 'https://www.fao.org/e-agriculture/news/mobile-applications-agriculture'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('technology.title')}</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('technology.subtitle')}
          </p>
        </div>

        {/* Technologies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {technologies.map((tech) => (
            <div
              key={tech.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="p-6">
                <div className="text-6xl mb-4 text-center group-hover:scale-110 transition-transform">
                  {tech.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  {tech.name}
                </h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {tech.description}
                </p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">{t('technology.keyBenefits')}</h4>
                  <ul className="space-y-1">
                    {tech.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <span className="text-primary-500 mr-2 mt-0.5">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={tech.learnMore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm group-hover:underline"
                >
                  {t('technology.learnMore')}
                  <svg
                    className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">{t('technology.readyToModernize')}</h2>
          <p className="text-xl mb-6 text-primary-50">
            {t('technology.modernizeSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              {t('technology.getStartedGuide')}
            </a>
            <a
              href="#"
              className="bg-primary-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-900 transition-colors border-2 border-white"
            >
              {t('technology.findLocalSuppliers')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnologyHub;
