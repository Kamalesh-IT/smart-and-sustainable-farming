import React from 'react';
import { Link } from 'react-router-dom';
import useTranslation from '../hooks/useTranslation';

const HeroSection = () => {
  const { t } = useTranslation();
  return (
    <div className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            {t('home.heroTitle')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-50 max-w-3xl mx-auto">
            {t('home.heroSubtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/crops"
              className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
            >
              {t('home.getStarted')}
            </Link>
            <Link
              to="/technology"
              className="bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-800 transition-colors border-2 border-white"
            >
              {t('home.learnMore')}
            </Link>
          </div>

          {/* Feature Icons */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors">
              <div className="text-4xl mb-3">🌾</div>
              <h3 className="text-xl font-semibold mb-2">{t('home.features.sustainable')}</h3>
              <p className="text-primary-50">{t('home.features.sustainableDesc')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="text-xl font-semibold mb-2">{t('home.features.efficient')}</h3>
              <p className="text-primary-50">{t('home.features.efficientDesc')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 hover:bg-white/20 transition-colors">
              <div className="text-4xl mb-3">💰</div>
              <h3 className="text-xl font-semibold mb-2">{t('home.features.profitable')}</h3>
              <p className="text-primary-50">{t('home.features.profitableDesc')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
