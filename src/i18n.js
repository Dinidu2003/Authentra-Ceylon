import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslations from './locales/en/translation.json';
import frTranslations from './locales/fr/translation.json';
import deTranslations from './locales/de/translation.json';
import itTranslations from './locales/it/translation.json';

const resources = {
  en: { translation: enTranslations.translation },
  fr: { translation: frTranslations.translation },
  de: { translation: deTranslations.translation },
  it: { translation: itTranslations.translation },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: ['en', 'fr', 'de', 'it'],
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    detection: {
      order: ['path', 'cookie', 'localStorage', 'navigator'],
      caches: ['localStorage', 'cookie'],
      lookupFromPathIndex: 0,
    }
  });

export default i18n;
