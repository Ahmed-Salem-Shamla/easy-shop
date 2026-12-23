import { NAVIGATION } from '../data/navigation.js';
import { html } from '../utils/html.js';

const link = (id) => html`<li><a href="#${id}" data-i18n="nav.${id}"></a></li>`;

export function navigationLinks() {
  return html`<ul>${NAVIGATION.map(link)}</ul>`;
}
