import React, { useState } from 'react';
import useTranslation from '../hooks/useTranslation';

const FAQ = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'What is Smart Farming?',
      answer: 'Smart farming is the application of modern technologies like IoT sensors, AI, drones, and data analytics to agricultural practices. It helps farmers make data-driven decisions, optimize resource usage, increase productivity, and reduce environmental impact. Smart farming includes precision agriculture, automated irrigation, crop monitoring, and predictive analytics.',
      category: 'General'
    },
    {
      id: 2,
      question: 'How can IoT help in farming?',
      answer: 'IoT (Internet of Things) devices in farming include sensors that monitor soil moisture, temperature, humidity, and crop health in real-time. These sensors send data to your smartphone or computer, allowing you to make informed decisions about irrigation, fertilization, and pest control. IoT helps reduce water waste, optimize fertilizer use, and detect problems early before they affect your entire crop.',
      category: 'Technology'
    },
    {
      id: 3,
      question: 'Is this website free to use?',
      answer: 'Yes! Our website is completely free for all farmers. We provide free access to crop guides, technology information, weather updates, market prices, government scheme details, and community forums. Our mission is to make agricultural knowledge accessible to everyone without any cost barriers.',
      category: 'General'
    },
    {
      id: 4,
      question: 'How can I get crop recommendations?',
      answer: 'You can browse our Crop Learning section which contains detailed guides for various crops. Each guide includes information about soil requirements, water needs, climate conditions, fertilizers, pest control, and harvesting. You can also use the search and filter features to find crops suitable for your region and conditions. Additionally, you can ask questions in our Community forum where experienced farmers share their recommendations.',
      category: 'Crops'
    },
    {
      id: 5,
      question: 'What is organic farming and how do I start?',
      answer: 'Organic farming is a method of crop production that avoids synthetic chemicals, pesticides, and fertilizers. To start: 1) Stop using chemical fertilizers and pesticides, 2) Use organic compost and manure, 3) Practice crop rotation, 4) Use natural pest control methods like neem oil, 5) Get organic certification if you plan to sell as organic. Check our Sustainability page for detailed guides on organic farming practices.',
      category: 'Organic Farming'
    },
    {
      id: 6,
      question: 'How accurate is the weather information?',
      answer: 'Our weather information is powered by OpenWeatherMap API, which provides real-time weather data from meteorological stations worldwide. While weather forecasts are generally accurate for 3-5 days, they become less precise for longer periods. We recommend checking weather updates daily and using the information as a guide for planning your farming activities like irrigation, spraying, and harvesting.',
      category: 'Weather'
    },
    {
      id: 7,
      question: 'How do I apply for government schemes?',
      answer: 'To apply for government schemes: 1) Visit our Government Schemes page to find schemes you\'re eligible for, 2) Check the eligibility criteria carefully, 3) Gather required documents (Aadhaar, land records, bank details), 4) Visit the official scheme website or your local agriculture office, 5) Fill out the application form with accurate information, 6) Submit documents and track your application status. You can also call the Kisan Call Center at 1800-180-1551 for assistance.',
      category: 'Government Schemes'
    },
    {
      id: 8,
      question: 'Are the market prices real-time?',
      answer: 'The market prices shown on our website are indicative and updated regularly. For the most accurate, real-time prices, we recommend visiting official portals like Agmarknet (agmarknet.gov.in) or eNAM (enam.gov.in), or contacting your local APMC (Agricultural Produce Market Committee). Prices can vary based on crop quality, variety, and local market conditions.',
      category: 'Market'
    },
    {
      id: 9,
      question: 'What is drip irrigation and is it expensive?',
      answer: 'Drip irrigation is a water-efficient method where water is delivered directly to plant roots through a network of pipes and emitters. Benefits include 40-70% water savings, reduced weed growth, and better crop yields. Initial cost varies based on farm size (₹50,000-₹1,50,000 per acre), but government subsidies of 40-55% are available under PMKSY scheme. The system typically pays for itself within 2-3 years through water savings and increased yields.',
      category: 'Technology'
    },
    {
      id: 10,
      question: 'How can I join the farming community?',
      answer: 'Simply visit our Community page where you can read posts from other farmers, ask questions, and share your experiences. No registration is currently required to view posts. To create your own posts, enter your name and question in the form provided. You can also connect with us on social media (Facebook, Instagram, YouTube) to join discussions and stay updated with farming tips.',
      category: 'Community'
    },
    {
      id: 11,
      question: 'What is crop rotation and why is it important?',
      answer: 'Crop rotation is the practice of growing different crops in the same field in sequential seasons. Benefits include: improved soil fertility (especially when including legumes), reduced pest and disease problems, better weed control, and increased yields. A simple rotation example: Rice → Wheat → Pulses → Rice. This breaks pest cycles and naturally replenishes soil nutrients.',
      category: 'Best Practices'
    },
    {
      id: 12,
      question: 'How do I control pests without chemicals?',
      answer: 'Organic pest control methods include: 1) Neem oil spray for various pests, 2) Companion planting (e.g., marigolds repel insects), 3) Encouraging beneficial insects like ladybugs, 4) Using pheromone traps, 5) Crop rotation to break pest cycles, 6) Maintaining field hygiene, 7) Using resistant crop varieties. Integrated Pest Management (IPM) combines multiple methods for effective, eco-friendly pest control.',
      category: 'Pest Control'
    },
    {
      id: 13,
      question: 'What is soil health card and how do I get one?',
      answer: 'A Soil Health Card provides information about your soil\'s nutrient status and recommendations for appropriate fertilizer dosage. To get one: 1) Visit your nearest soil testing laboratory or Krishi Vigyan Kendra, 2) Provide soil samples from your field (collect from multiple spots), 3) The lab will test for pH, nitrogen, phosphorus, potassium, and other nutrients, 4) You\'ll receive a card with results and recommendations. The service is free under the Soil Health Card Scheme.',
      category: 'Soil Management'
    },
    {
      id: 14,
      question: 'Can I use this website on my mobile phone?',
      answer: 'Yes! Our website is fully responsive and works perfectly on mobile phones, tablets, and computers. You can access all features including crop guides, weather information, market prices, and community forums from any device with an internet connection. The mobile version is optimized for easy reading and navigation on smaller screens.',
      category: 'General'
    },
    {
      id: 15,
      question: 'How do I contact support if I have questions?',
      answer: 'You can reach us through multiple channels: 1) Visit our Contact page and fill out the contact form, 2) Email us at support@smartfarming.com, 3) Call the Kisan Call Center at 1800-180-1551 for agricultural queries, 4) Post your question in the Community forum where other farmers and experts can help, 5) Connect with us on social media (Facebook, Instagram, YouTube) for quick responses.',
      category: 'General'
    }
  ];

  const categories = [t('faq.categories.all'), ...new Set(faqs.map(faq => faq.category))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredFaqs = selectedCategory === 'All'
    ? faqs
    : faqs.filter(faq => faq.category === selectedCategory);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">❓ {t('faq.title')}</h1>
          <p className="text-lg text-gray-600">
            {t('faq.subtitle')}
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-colors text-sm ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-primary-50 shadow-sm'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4 mb-12">
          {filteredFaqs.map((faq, index) => (
            <div
              key={faq.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1 pr-4">
                  <div className="flex items-center mb-1">
                    <span className="text-primary-600 font-semibold text-sm mr-2">
                      {faq.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                </div>
                <svg
                  className={`w-6 h-6 text-gray-500 transition-transform flex-shrink-0 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <div className="border-t pt-4">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">{t('faq.stillHaveQuestions')}</h2>
          <p className="text-primary-50 mb-6">
            {t('faq.stillHaveQuestionsSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors inline-block"
            >
              {t('faq.contactUs')}
            </a>
            <a
              href="/community"
              className="bg-primary-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-900 transition-colors border-2 border-white inline-block"
            >
              {t('faq.askCommunity')}
            </a>
          </div>
        </div>

        {/* Quick Help */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{t('faq.quickHelp')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-primary-50 rounded-lg">
              <div className="text-3xl mb-2">📞</div>
              <h4 className="font-semibold text-gray-900 mb-1">{t('faq.helpResources.kisanCallCenter')}</h4>
              <p className="text-primary-600 font-bold">{t('faq.helpResources.kisanCallCenterNumber')}</p>
              <p className="text-sm text-gray-600">{t('faq.helpResources.kisanCallCenterHours')}</p>
            </div>
            <div className="text-center p-4 bg-primary-50 rounded-lg">
              <div className="text-3xl mb-2">📧</div>
              <h4 className="font-semibold text-gray-900 mb-1">{t('faq.helpResources.emailSupport')}</h4>
              <p className="text-primary-600 font-bold text-sm">{t('faq.helpResources.emailAddress')}</p>
              <p className="text-sm text-gray-600">{t('faq.helpResources.emailResponse')}</p>
            </div>
            <div className="text-center p-4 bg-primary-50 rounded-lg">
              <div className="text-3xl mb-2">💬</div>
              <h4 className="font-semibold text-gray-900 mb-1">{t('faq.helpResources.communityForum')}</h4>
              <p className="text-primary-600 font-bold">{t('faq.helpResources.communityForumAction')}</p>
              <p className="text-sm text-gray-600">{t('faq.helpResources.communityForumDesc')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
