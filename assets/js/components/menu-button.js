import { html } from '../utils/html.js';
import { icon } from './icon.js';

export function menuButton() {
  return html`
    <button class="menu-button" type="button" id="menu-toggle"
      aria-expanded="false" aria-controls="site-nav" data-i18n-attr="aria-label:nav.menu">
      ${icon('menu', 'menu-button__open')}
      ${icon('close', 'menu-button__close')}
    </button>
  `;
}
