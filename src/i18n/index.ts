import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en } from './en';
import { ru } from './ru';
import { uz } from './uz';

export const LANGS = ['uz', 'ru', 'en'] as const;
export type Lang = (typeof LANGS)[number];

function readStored(): Lang {
  try {
    const v = localStorage.getItem('uc_lang');
    if (v === 'uz' || v === 'ru' || v === 'en') return v;
  } catch {
    /* storage unavailable */
  }
  return 'uz'; // Uzbek is the default language
}

const initial = readStored();

void i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: uz },
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: initial,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

document.documentElement.lang = initial;

i18n.on('languageChanged', (l) => {
  document.documentElement.lang = l;
  try {
    localStorage.setItem('uc_lang', l);
  } catch {
    /* ignore */
  }
});

export default i18n;
