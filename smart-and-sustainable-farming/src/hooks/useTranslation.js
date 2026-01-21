import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

/**
 * Custom hook for translation functionality
 * @returns {Object} { t: translation function, currentLanguage }
 */
const useTranslation = () => {
  const { currentLanguage } = useLanguage();

  /**
   * Translation function that retrieves translated text
   * @param {string} key - The translation key (e.g., 'nav.home')
   * @param {string} fallback - Fallback text if translation not found
   * @returns {string} Translated text or fallback
   */
  const t = (key, fallback = '') => {
    try {
      // Split the key by dots to navigate nested objects
      const keys = key.split('.');
      let value = translations[currentLanguage];

      // Navigate through the nested object structure
      for (const k of keys) {
        if (value && typeof value === 'object') {
          value = value[k];
        } else {
          value = undefined;
          break;
        }
      }

      // Return the translated value or fallback
      return value || fallback || key;
    } catch (error) {
      console.warn(`Translation key "${key}" not found for language "${currentLanguage}"`);
      return fallback || key;
    }
  };

  return {
    t,
    currentLanguage,
  };
};

export default useTranslation;