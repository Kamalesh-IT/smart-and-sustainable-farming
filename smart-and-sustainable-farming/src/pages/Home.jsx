import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import useTranslation from '../hooks/useTranslation';

const Home = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* About Smart Farming Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('home.whatIsSmartFarming')}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('home.smartFarmingDescription')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{t('home.features.aiAutomation')}</h3>
              <p className="text-gray-600">{t('home.features.aiAutomationDesc')}</p>
            </div>
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">📡</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{t('home.features.iotSensors')}</h3>
              <p className="text-gray-600">{t('home.features.iotSensorsDesc')}</p>
            </div>
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">🚁</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{t('home.features.drones')}</h3>
              <p className="text-gray-600">{t('home.features.dronesDesc')}</p>
            </div>
            <div className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">💧</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{t('home.features.smartIrrigation')}</h3>
              <p className="text-gray-600">{t('home.features.smartIrrigationDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            {t('home.benefitsTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-2xl font-semibold mb-3 text-primary-700">{t('home.benefits.sustainability')}</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span>{t('home.benefits.sustainabilityFeatures.reducedImpact')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span>{t('home.benefits.sustainabilityFeatures.conserveResources')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span>{t('home.benefits.sustainabilityFeatures.lowerFootprint')}</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-2xl font-semibold mb-3 text-primary-700">{t('home.benefits.efficiency')}</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span>{t('home.benefits.efficiencyFeatures.optimizedUsage')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span>{t('home.benefits.efficiencyFeatures.reducedCosts')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span>{t('home.benefits.efficiencyFeatures.betterManagement')}</span>
                </li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl mb-4">💵</div>
              <h3 className="text-2xl font-semibold mb-3 text-primary-700">{t('home.benefits.profitability')}</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span>{t('home.benefits.profitabilityFeatures.higherYields')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span>{t('home.benefits.profitabilityFeatures.reducedWaste')}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span>{t('home.benefits.profitabilityFeatures.betterPrices')}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('home.ctaTitle')}
          </h2>
          <p className="text-xl mb-8 text-primary-50">
            {t('home.ctaSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/crops"
              className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              {t('home.ctaLearnCrops')}
            </Link>
            <Link
              to="/community"
              className="bg-primary-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-900 transition-colors border-2 border-white"
            >
              {t('home.ctaJoinCommunity')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
