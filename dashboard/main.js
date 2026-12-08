/**
 * Main entry point for the Dashboard Application
 * Initializes the modular dashboard when the DOM is loaded
 */
import { DashboardApp } from './modules/dashboardApp.js';
import { setLanguage } from './modules/i18n/i18n.js';
import { DEFAULT_LANGUAGE } from './modules/i18n/languages.js';

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
  await setLanguage(DEFAULT_LANGUAGE);
  window.dashboardApp = new DashboardApp();
});