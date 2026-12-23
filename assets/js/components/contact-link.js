import { html } from '../utils/html.js';

export function contactLink({ label, labelKey, text, href, external }) {
  return html`
    <a href="${href}" ${external && 'target="_blank" rel="noopener noreferrer"'}>
      ${labelKey ? html`<span data-i18n="${labelKey}"></span>` : html`<span>${label}</span>`}
      <strong dir="ltr">${text}</strong>
    </a>
  `;
}
