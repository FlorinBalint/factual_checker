/**
 * Internationalization (i18n) module.
 * Translation files are JS modules loaded lazily on first use.
 *
 * Usage:
 *   import { setLanguage, translate, getCurrentLanguage } from './i18n/i18n.js';
 *   import { MSG } from './i18n/messages.js';
 *
 *   await setLanguage(LANG.RO);
 *   translate(MSG.DASHBOARD_TITLE); // => "Dashboard Credibilitate Politicieni"
 */
import { LANG, SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from './languages.js';

const translations = {};
let currentLanguage = DEFAULT_LANGUAGE;

/**
 * Map of language codes to their dynamic import loaders.
 * Add new languages here when expanding support.
 */
const languageLoaders = {
  [LANG.RO]: () => import('./ro.js'),
  [LANG.EN]: () => import('./en.js'),
};

/**
 * Load a language's translations (lazy, cached).
 * Private — called automatically by setLanguage().
 */
async function loadLanguage(lang) {
  if (translations[lang]) return;

  const loader = languageLoaders[lang];
  if (!loader) {
    throw new Error(`No translation file registered for language: ${lang}`);
  }

  const module = await loader();
  translations[lang] = module.default;
}

/**
 * Set the active language. Loads the translation file on first call for that language.
 */
export async function setLanguage(lang) {
  if (!SUPPORTED_LANGUAGES.includes(lang)) {
    throw new Error(`Unsupported language: ${lang}. Supported: ${SUPPORTED_LANGUAGES.join(', ')}`);
  }
  await loadLanguage(lang);
  currentLanguage = lang;
}

/**
 * Translate a message ID using the current language.
 * Falls back to English, then returns the raw key if nothing is found.
 */
export function translate(messageId) {
  const langStrings = translations[currentLanguage];
  if (langStrings && langStrings[messageId] !== undefined) {
    return langStrings[messageId];
  }
  // Fallback to English
  const enStrings = translations[LANG.EN];
  if (enStrings && enStrings[messageId] !== undefined) {
    return enStrings[messageId];
  }
  return messageId;
}

/**
 * Get the current language code.
 */
export function getCurrentLanguage() {
  return currentLanguage;
}
