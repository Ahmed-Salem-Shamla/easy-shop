import { html } from '../utils/html.js';

/** Text: <id>.title and, when `hasLead` is true, <id>.lead */
export function sectionHead(id, { hasLead = true } = {}) {
  return html`
    <header class="section__head">
      <h2 id="${id}-title" data-i18n="${id}.title"></h2>
      ${hasLead && html`<p data-i18n="${id}.lead"></p>`}
    </header>
  `;
}
