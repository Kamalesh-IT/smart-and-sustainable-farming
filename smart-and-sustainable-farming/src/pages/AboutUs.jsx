import React from 'react';
import useTranslation from '../hooks/useTranslation';

const AboutUs = () => {
  const { t } = useTranslation();
  const team = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      role: 'Agricultural Scientist',
      image: '👨‍🔬',
      description: '20+ years in sustainable farming research'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Technology Lead',
      image: '👩‍💻',
      description: 'Expert in AgriTech solutions and IoT'
    },
    {
      id: 3,
      name: 'Amit Patel',
      role: 'Community Manager',
      image: '👨‍🌾',
      description: 'Connecting farmers across India'
    },
    {
      id: 4,
      name: 'Sunita Devi',
      role: 'Organic Farming Specialist',
      image: '👩‍🌾',
      description: 'Promoting chemical-free agriculture'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('about.title')}</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-xl p-12 text-white text-center mb-12">
          <div className="text-6xl mb-6">🌱</div>
          <h2 className="text-3xl font-bold mb-4">{t('about.heroTitle')}</h2>
          <p className="text-xl text-primary-50 max-w-3xl mx-auto">
            {t('about.heroSubtitle')}
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-5xl mb-4 text-center">🎯</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{t('about.missionTitle')}</h3>
            <p className="text-gray-700 leading-relaxed">
              {t('about.missionDescription')}
            </p>
            <ul className="mt-4 space-y-2">
              <li className="flex items-start text-gray-700">
                <span className="text-primary-500 mr-2 mt-1">✓</span>
                <span>{t('about.missionList.education')}</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-primary-500 mr-2 mt-1">✓</span>
                <span>{t('about.missionList.sustainability')}</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-primary-500 mr-2 mt-1">✓</span>
                <span>{t('about.missionList.technology')}</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-5xl mb-4 text-center">🔭</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{t('about.visionTitle')}</h3>
            <p className="text-gray-700 leading-relaxed">
              {t('about.visionDescription')}
            </p>
            <ul className="mt-4 space-y-2">
              <li className="flex items-start text-gray-700">
                <span className="text-primary-500 mr-2 mt-1">✓</span>
                <span>{t('about.visionList.platform')}</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-primary-500 mr-2 mt-1">✓</span>
                <span>{t('about.visionList.community')}</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-primary-500 mr-2 mt-1">✓</span>
                <span>{t('about.visionList.adoption')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* What We Offer */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">{t('about.whatWeOffer')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-primary-50 rounded-lg">
              <div className="text-4xl mb-3">📚</div>
              <h4 className="font-semibold text-gray-900 mb-2">{t('about.offerList.learning')}</h4>
              <p className="text-gray-600 text-sm">
                {t('about.offerList.learningDesc')}
              </p>
            </div>
            <div className="text-center p-6 bg-primary-50 rounded-lg">
              <div className="text-4xl mb-3">🤝</div>
              <h4 className="font-semibold text-gray-900 mb-2">{t('about.offerList.community')}</h4>
              <p className="text-gray-600 text-sm">
                {t('about.offerList.communityDesc')}
              </p>
            </div>
            <div className="text-center p-6 bg-primary-50 rounded-lg">
              <div className="text-4xl mb-3">⚙️</div>
              <h4 className="font-semibold text-gray-900 mb-2">{t('about.offerList.technology')}</h4>
              <p className="text-gray-600 text-sm">
                {t('about.offerList.technologyDesc')}
              </p>
            </div>
            <div className="text-center p-6 bg-primary-50 rounded-lg">
              <div className="text-4xl mb-3">🌦️</div>
              <h4 className="font-semibold text-gray-900 mb-2">{t('about.offerList.weather')}</h4>
              <p className="text-gray-600 text-sm">
                {t('about.offerList.weatherDesc')}
              </p>
            </div>
            <div className="text-center p-6 bg-primary-50 rounded-lg">
              <div className="text-4xl mb-3">💰</div>
              <h4 className="font-semibold text-gray-900 mb-2">{t('about.offerList.market')}</h4>
              <p className="text-gray-600 text-sm">
                {t('about.offerList.marketDesc')}
              </p>
            </div>
            <div className="text-center p-6 bg-primary-50 rounded-lg">
              <div className="text-4xl mb-3">🏛️</div>
              <h4 className="font-semibold text-gray-900 mb-2">{t('about.offerList.schemes')}</h4>
              <p className="text-gray-600 text-sm">
                {t('about.offerList.schemesDesc')}
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t('about.meetTeam')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.id} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow p-6 text-center">
                <div className="text-6xl mb-4">{member.image}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">{t('about.coreValues')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">🌍</div>
              <h4 className="font-semibold text-gray-900 mb-2">{t('about.values.sustainability')}</h4>
              <p className="text-gray-600 text-sm">
                {t('about.values.sustainabilityDesc')}
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🎓</div>
              <h4 className="font-semibold text-gray-900 mb-2">{t('about.values.education')}</h4>
              <p className="text-gray-600 text-sm">
                {t('about.values.educationDesc')}
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">💡</div>
              <h4 className="font-semibold text-gray-900 mb-2">{t('about.values.innovation')}</h4>
              <p className="text-gray-600 text-sm">
                {t('about.values.innovationDesc')}
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">❤️</div>
              <h4 className="font-semibold text-gray-900 mb-2">{t('about.values.community')}</h4>
              <p className="text-gray-600 text-sm">
                {t('about.values.communityDesc')}
              </p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-xl p-8 text-white mb-12">
          <h3 className="text-2xl font-bold mb-8 text-center">{t('about.impactTitle')}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <p className="text-primary-50">{t('about.impact.farmers')}</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">50+</div>
              <p className="text-primary-50">{t('about.impact.guides')}</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">100+</div>
              <p className="text-primary-50">{t('about.impact.articles')}</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <p className="text-primary-50">{t('about.impact.support')}</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('about.joinMission')}</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            {t('about.joinDescription')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              {t('about.joinCommunity')}
            </button>
            <button className="bg-gray-200 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
              {t('about.contactUs')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
