// Import all translation files
import en from './en';
import hi from './hi';
import ta from './ta';
import te from './te';
import mr from './mr';
import bn from './bn';

// Export all translations
export {
  en,
  hi,
  ta,
  te,
  mr,
  bn,
};

// Translation mapping object
export const translations = {
  en,
  hi,
  ta,
  te,
  mr,
  bn,
};

// Available languages
export const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
];

export default translations;