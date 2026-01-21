import React, { useState } from 'react';
import useTranslation from '../hooks/useTranslation';

const GovernmentSchemes = () => {
  const { t } = useTranslation();
  const schemes = [
    {
      id: 1,
      title: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
      icon: '💰',
      description: 'Direct income support of ₹6,000 per year to all landholding farmer families in three equal installments.',
      eligibility: [
        'All landholding farmer families',
        'Small and marginal farmers',
        'Valid Aadhaar card required',
        'Bank account linked with Aadhaar'
      ],
      benefits: '₹2,000 every 4 months (₹6,000/year)',
      link: 'https://pmkisan.gov.in/',
      category: 'Financial Support'
    },
    {
      id: 2,
      title: 'Soil Health Card Scheme',
      icon: '🌱',
      description: 'Provides soil health cards to farmers with information on nutrient status and recommendations for appropriate dosage of nutrients.',
      eligibility: [
        'All farmers across India',
        'Free of cost',
        'Available at soil testing labs',
        'Valid for 3 years'
      ],
      benefits: 'Free soil testing and nutrient recommendations',
      link: 'https://soilhealth.dac.gov.in/',
      category: 'Soil Management'
    },
    {
      id: 3,
      title: 'Kisan Credit Card (KCC)',
      icon: '💳',
      description: 'Provides adequate and timely credit support to farmers for their cultivation and other needs at concessional interest rates.',
      eligibility: [
        'All farmers (owner cultivators)',
        'Tenant farmers and sharecroppers',
        'Self-help groups',
        'Joint liability groups'
      ],
      benefits: 'Credit up to ₹3 lakh at 4% interest rate',
      link: 'https://www.india.gov.in/spotlight/kisan-credit-card-kcc',
      category: 'Credit & Loans'
    },
    {
      id: 4,
      title: 'National Agriculture Market (eNAM)',
      icon: '🏪',
      description: 'Pan-India electronic trading portal for agricultural commodities to provide better price discovery and transparency.',
      eligibility: [
        'All farmers',
        'Traders',
        'Commission agents',
        'Buyers across India'
      ],
      benefits: 'Better price discovery, transparent auctions, online payment',
      link: 'https://www.enam.gov.in/',
      category: 'Marketing'
    },
    {
      id: 5,
      title: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
      icon: '🛡️',
      description: 'Crop insurance scheme providing financial support to farmers in case of crop failure due to natural calamities.',
      eligibility: [
        'All farmers growing notified crops',
        'Sharecroppers and tenant farmers',
        'Compulsory for loanee farmers',
        'Voluntary for non-loanee farmers'
      ],
      benefits: 'Comprehensive risk coverage at low premium',
      link: 'https://pmfby.gov.in/',
      category: 'Insurance'
    },
    {
      id: 6,
      title: 'PM Kisan Maandhan Yojana',
      icon: '👴',
      description: 'Pension scheme for small and marginal farmers providing assured monthly pension of ₹3,000 after 60 years of age.',
      eligibility: [
        'Small and marginal farmers',
        'Age between 18-40 years',
        'Landholding up to 2 hectares',
        'Not covered under other pension schemes'
      ],
      benefits: '₹3,000 monthly pension after 60 years',
      link: 'https://maandhan.in/',
      category: 'Pension'
    },
    {
      id: 7,
      title: 'Paramparagat Krishi Vikas Yojana (PKVY)',
      icon: '🌿',
      description: 'Promotes organic farming through cluster approach and PGS certification.',
      eligibility: [
        'Groups of farmers',
        'Minimum 50 farmers per cluster',
        'Organic farming practitioners',
        'Willing to adopt organic practices'
      ],
      benefits: '₹50,000 per hectare for 3 years',
      link: 'https://pgsindia-ncof.gov.in/',
      category: 'Organic Farming'
    },
    {
      id: 8,
      title: 'Pradhan Mantri Krishi Sinchai Yojana (PMKSY)',
      icon: '💧',
      description: 'Aims to expand cultivable area with assured irrigation, improve water use efficiency, and adopt precision irrigation.',
      eligibility: [
        'All farmers',
        'Self-help groups',
        'Cooperatives',
        'Incorporated companies'
      ],
      benefits: 'Subsidy on drip/sprinkler irrigation systems',
      link: 'https://pmksy.gov.in/',
      category: 'Irrigation'
    },
    {
      id: 9,
      title: 'Kisan Rath Mobile App',
      icon: '🚚',
      description: 'Facilitates transportation of food grains and perishables during harvest season by connecting farmers with transporters.',
      eligibility: [
        'All farmers',
        'FPOs',
        'Transporters',
        'Free to use'
      ],
      benefits: 'Easy transport booking, fair rates, timely delivery',
      link: 'https://kisanrath.nic.in/',
      category: 'Logistics'
    },
    {
      id: 10,
      title: 'National Beekeeping & Honey Mission (NBHM)',
      icon: '🐝',
      description: 'Promotes scientific beekeeping to increase income of farmers and beekeepers.',
      eligibility: [
        'Farmers and beekeepers',
        'Entrepreneurs',
        'Self-help groups',
        'Cooperatives'
      ],
      benefits: 'Subsidy on beekeeping equipment and training',
      link: 'https://nbhm.gov.in/',
      category: 'Allied Activities'
    }
  ];

  const categories = [t('schemes.categories.all'), ...new Set(schemes.map(scheme => scheme.category))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSchemes = selectedCategory === 'All' 
    ? schemes 
    : schemes.filter(scheme => scheme.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">🏛️ {t('schemes.title')}</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('schemes.subtitle')}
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

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-5xl">{scheme.icon}</div>
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium">
                    {scheme.category}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {scheme.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {scheme.description}
                </p>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm flex items-center">
                    <span className="mr-2">✓</span>
                    {t('schemes.eligibility')}
                  </h4>
                  <ul className="space-y-1">
                    {scheme.eligibility.map((item, index) => (
                      <li key={index} className="text-sm text-gray-600 pl-4">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-primary-50 rounded-lg p-3 mb-4">
                  <p className="text-sm font-semibold text-primary-900">
                    💡 {scheme.benefits}
                  </p>
                </div>

                <a
                  href={scheme.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-primary-600 text-white text-center px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                >
                  {t('schemes.learnMore')}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Important Information */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-8 text-white">
          <h2 className="text-3xl font-bold mb-6 text-center">{t('schemes.howToApply')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-4xl mb-3">1️⃣</div>
              <h3 className="font-semibold mb-2">{t('schemes.steps.checkEligibility')}</h3>
              <p className="text-sm text-primary-50">{t('schemes.steps.checkEligibilityDesc')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-4xl mb-3">2️⃣</div>
              <h3 className="font-semibold mb-2">{t('schemes.steps.gatherDocuments')}</h3>
              <p className="text-sm text-primary-50">{t('schemes.steps.gatherDocumentsDesc')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-4xl mb-3">3️⃣</div>
              <h3 className="font-semibold mb-2">{t('schemes.steps.visitPortal')}</h3>
              <p className="text-sm text-primary-50">{t('schemes.steps.visitPortalDesc')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-4xl mb-3">4️⃣</div>
              <h3 className="font-semibold mb-2">{t('schemes.steps.trackApplication')}</h3>
              <p className="text-sm text-primary-50">{t('schemes.steps.trackApplicationDesc')}</p>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center text-lg">
            <span className="text-2xl mr-2">📞</span>
            {t('schemes.needHelp')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-700">
            <div>
              <p className="font-medium mb-1">{t('schemes.helpResources.kisanCallCenter')}</p>
              <p className="text-primary-600 font-semibold">{t('schemes.helpResources.kisanCallCenterNumber')}</p>
            </div>
            <div>
              <p className="font-medium mb-1">{t('schemes.helpResources.pmKisanHelpline')}</p>
              <p className="text-primary-600 font-semibold">{t('schemes.helpResources.pmKisanNumber')}</p>
            </div>
            <div>
              <p className="font-medium mb-1">{t('schemes.helpResources.visit')}</p>
              <p className="text-primary-600 font-semibold">{t('schemes.helpResources.localOffice')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovernmentSchemes;
