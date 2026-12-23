import { LOCALES } from '../../locales/index.js';

/** Text of a key in the current language. A missing key falls back to English, then to the key. */
export function translate(key) {
  return LOCALES[window.preferences.language]?.[key] ?? LOCALES.en[key] ?? key;
}
