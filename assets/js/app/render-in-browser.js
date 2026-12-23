import { translatePage } from '../behaviors/language/translate-page.js';
import { pageMarkup } from './page-markup.js';
import { scrollToHash } from './scroll-to-hash.js';

/** Development only: the live site arrives already rendered. */
export function renderInBrowser(root) {
  root.innerHTML = pageMarkup();
  translatePage();
  scrollToHash();
}
