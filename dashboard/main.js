/**
 * Main entry point for the Dashboard Application
 * Initializes the modular dashboard when the DOM is loaded
 */
import { DashboardApp } from './modules/dashboardApp.js';
import { setLanguage } from './modules/i18n/i18n.js';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from './modules/i18n/languages.js';

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  const lang = SUPPORTED_LANGUAGES.includes(urlLang) ? urlLang : DEFAULT_LANGUAGE;
  await setLanguage(lang);
  window.dashboardApp = new DashboardApp();
});