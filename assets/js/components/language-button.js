import { html } from '../utils/html.js';
import { icon } from './icon.js';

/** Each language is written in itself, so these two names are never translated. */
const label = () => html`
  ${icon('globe')}
  <span class="language-button__to-ar" lang="ar">العربية</span>
  <span class="language-button__to-en" lang="en">English</span>
`;

/**
 * On the live site each language has its own page, so this is a link that search
 * engines can follow. During development there is one page, and it is a button.
 */
export function languageButton(link) {
  if (!link) {
    return html`<button class="language-button" type="button" id="language-toggle">${label()}</button>`;
  }
  return html`
    <a class="language-button" id="language-toggle" href="${link.href}" hreflang="${link.language}">
      ${label()}
    </a>
  `;
}
