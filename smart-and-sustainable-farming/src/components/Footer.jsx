import React from 'react';
import { Link } from 'react-router-dom';
import useTranslation from '../hooks/useTranslation';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-primary-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <span className="text-2xl mr-2">🌱</span>
              {t('footer.brandName')}
            </h3>
            <p className="text-primary-100 text-sm mb-4">
              {t('footer.brandDescription')}
            </p>
            <div className="space-y-2 mt-4">
              <Link to="/analytics" className="block text-primary-100 hover:text-white transition-colors text-sm">
                📊 Analytics
              </Link>
              <Link to="/ai-recommendations" className="block text-primary-100 hover:text-white transition-colors text-sm">
                🤖 AI Recommendations
              </Link>
              <Link to="/iot-dashboard" className="block text-primary-100 hover:text-white transition-colors text-sm">
                📡 IoT Dashboard
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-primary-100 hover:text-white transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/crops" className="text-primary-100 hover:text-white transition-colors">
                  {t('nav.learnCrops')}
                </Link>
              </li>
              <li>
                <Link to="/technology" className="text-primary-100 hover:text-white transition-colors">
                  {t('nav.technologies')}
                </Link>
              </li>
              <li>
                <Link to="/weather" className="text-primary-100 hover:text-white transition-colors">
                  {t('nav.weather')}
                </Link>
              </li>
              <li>
                <Link to="/market" className="text-primary-100 hover:text-white transition-colors">
                  {t('nav.marketPrices')}
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-primary-100 hover:text-white transition-colors">
                  {t('nav.shop')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Learning */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.learning')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/organic-farming" className="text-primary-100 hover:text-white transition-colors">
                  Organic Farming
                </Link>
              </li>
              <li>
                <Link to="/soil-management" className="text-primary-100 hover:text-white transition-colors">
                  Soil Management
                </Link>
              </li>
              <li>
                <Link to="/pest-control" className="text-primary-100 hover:text-white transition-colors">
                  Pest Control
                </Link>
              </li>
              <li>
                <Link to="/smart-irrigation" className="text-primary-100 hover:text-white transition-colors">
                  Smart Irrigation
                </Link>
              </li>
              <li>
                <Link to="/smart-machinery" className="text-primary-100 hover:text-white transition-colors">
                  Smart Machinery
                </Link>
              </li>
              <li>
                <Link to="/tutorials" className="text-primary-100 hover:text-white transition-colors">
                  Video Tutorials
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.resources')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/schemes" className="text-primary-100 hover:text-white transition-colors">
                  Government Schemes
                </Link>
              </li>
              <li>
                <Link to="/sustainability" className="text-primary-100 hover:text-white transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-primary-100 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-primary-100 hover:text-white transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link to="/training" className="text-primary-100 hover:text-white transition-colors">
                  Training Programs
                </Link>
              </li>
              <li>
                <Link to="/success-stories" className="text-primary-100 hover:text-white transition-colors">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-primary-100 hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/research" className="text-primary-100 hover:text-white transition-colors">
                  Research Updates
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-primary-100 hover:text-white transition-colors">
                  Events
                </Link>
              </li>
            </ul>
          </div>

          {/* About & Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.aboutSupport')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-primary-100 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-100 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/feedback" className="text-primary-100 hover:text-white transition-colors">
                  Feedback
                </Link>
              </li>
              <li>
                <Link to="/financial-support" className="text-primary-100 hover:text-white transition-colors">
                  Financial Support
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-primary-100 hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-primary-100 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-primary-100 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a href="tel:1800-180-1551" className="text-primary-100 hover:text-white transition-colors">
                  Helpline: 1800-180-1551
                </a>
              </li>
            </ul>
            <h4 className="text-lg font-semibold mt-6 mb-4">{t('footer.connectWithUs')}</h4>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-100 hover:text-white transition-colors"
                aria-label={t('footer.socialLinks.facebook')}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-100 hover:text-white transition-colors"
                aria-label={t('footer.socialLinks.instagram')}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-100 hover:text-white transition-colors"
                aria-label={t('footer.socialLinks.youtube')}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-800 mt-8 pt-8 text-center">
          <p className="text-primary-100 text-sm">
            © {new Date().getFullYear()} {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
