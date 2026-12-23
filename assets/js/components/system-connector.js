import { html } from '../utils/html.js';

/** The labelled line from a node to the API. */
export function systemConnector(id) {
  return html`<p class="connector connector--${id}" data-i18n="structure.link.${id}"></p>`;
}
