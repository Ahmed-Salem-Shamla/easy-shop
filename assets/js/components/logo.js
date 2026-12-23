import { LOGO_IMAGE } from '../config/paths.js';
import { SITE } from '../config/site.js';
import { html } from '../utils/html.js';

export function logo() {
  return html`
    <a class="logo" href="#top">
      <img src="${LOGO_IMAGE}" width="36" height="36" alt="">
      <span dir="ltr">${SITE.name}</span>
    </a>
  `;
}
