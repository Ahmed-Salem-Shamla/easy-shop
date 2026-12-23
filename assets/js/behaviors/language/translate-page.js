import { translate } from './translate.js';

function translateText(element) {
  element.textContent = translate(element.dataset.i18n);
}

function translateAttributes(element) {
  element.dataset.i18nAttr.split(';').forEach((pair) => {
    const [attribute, key] = pair.split(':');
    element.setAttribute(attribute, translate(key));
  });
}

/**
 * Writes every text on the page in the current language.
 *
 *   data-i18n="key"                       the element's text
 *   data-i18n-attr="attr:key;attr:key"    the element's attributes
 */
export function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(translateText);
  document.querySelectorAll('[data-i18n-attr]').forEach(translateAttributes);
}
