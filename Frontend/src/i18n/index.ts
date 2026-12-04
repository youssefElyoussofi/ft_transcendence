import i18n from 'i18next'
import {initReactI18next} from 'react-i18next'
import en from './locales/en.json'
import fr from './locales/fr.json'
import ar from './locales/ar.json'
import type {Locale} from '../api/types'


export interface LocaleOption {
    value: Locale;
    label: string;
    dir: 'ltr' | 'rtl';
    intl: string
}

export const LOCALES: LocaleOption[] = [
  { value: 'en', label: 'English',  dir: 'ltr', intl: 'en-GB' },
  { value: 'fr', label: 'Français', dir: 'ltr', intl: 'fr-FR' },
  { value: 'ar', label: 'العربية',  dir: 'rtl', intl: 'ar-MA' }
]

const KEY = 'reddrop.locale'
const stored = (): Locale => {
  try { return LOCALES.find(l => l.value === localStorage.getItem(KEY))?.value ?? 'fr' } catch { return 'fr' }
}

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, fr: { translation: fr }, ar: { translation: ar } },
  lng: stored(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false, prefix: '{', suffix: '}' }
})


export function setLocale(code: string): void {
  if(!code)
    return
  const locale = LOCALES.find(l => l.value === code) ?? LOCALES[1]
  void i18n.changeLanguage(locale.value)
  document.documentElement.lang = locale.value
  document.documentElement.dir = locale.dir
  try { localStorage.setItem(KEY, locale.value) } catch { /* private mode */ }
}


export const currentLocale = (): LocaleOption =>
  LOCALES.find(l => l.value === i18n.language) ?? LOCALES[1]

export default i18n