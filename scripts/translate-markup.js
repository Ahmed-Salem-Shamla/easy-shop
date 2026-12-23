import { LOCALES } from '../assets/js/locales/index.js';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escapeHtml = (text) => text.replace(/[&<>"]/g, (character) => ESCAPES[character]);

/** Writes the texts into the markup, in place of the data-i18n attributes. */
export function translateMarkup(markup, language) {
  const text = (key) => {
    const value = LOCALES[language][key];
    if (!value) throw new Error(`No "${language}" text for "${key}"`);
    return escapeHtml(value);
  };

  const translateAttributes = (tag, pairs) => pairs.split(';').reduce((result, pair) => {
    const [attribute, key] = pair.split(':');
    const withoutOld = result.replace(new RegExp(`\\s${attribute}="[^"]*"`), '');
    return withoutOld.replace(/>$/, ` ${attribute}="${text(key)}">`);
  }, tag.replace(/\s+data-i18n-attr="[^"]*"/, ''));

  return markup
    .replace(/<[^>]*\sdata-i18n-attr="([^"]+)"[^>]*>/g, translateAttributes)
    .replace(/\s+data-i18n="([^"]+)"([^>]*)>[^<]*</g, (match, key, rest) => `${rest}>${text(key)}<`);
}
