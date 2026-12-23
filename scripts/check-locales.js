import { LOCALES } from '../assets/js/locales/index.js';

/** Stops the build if a text exists in one language only. */
export function checkLocales() {
  const allKeys = new Set(Object.values(LOCALES).flatMap(Object.keys));
  const missing = Object.entries(LOCALES).flatMap(([language, texts]) => (
    [...allKeys].filter((key) => !texts[key]).map((key) => `${language}: ${key}`)
  ));
  if (missing.length) throw new Error(`Missing texts:\n${missing.join('\n')}`);
}
