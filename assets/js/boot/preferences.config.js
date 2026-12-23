/** Fixed values for preferences.js. A plain script, because it runs before the modules. */
window.PREFERENCES_CONFIG = Object.freeze({
  storageKeys: { theme: 'easy-shop:theme', language: 'easy-shop:language' },
  languageParameter: 'lang',
  languages: ['en', 'ar'],
  defaultLanguage: 'en',
  rtlLanguages: ['ar'],
  themes: ['system', 'light', 'dark'],
  defaultTheme: 'system',
});
