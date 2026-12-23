import { THEMES } from '../data/themes.js';
import { html } from '../utils/html.js';
import { icon } from './icon.js';

const themeButton = (theme) => html`
  <button type="button" data-theme-choice="${theme.id}" aria-pressed="false"
    data-i18n-attr="aria-label:theme.${theme.id};title:theme.${theme.id}">
    ${icon(theme.icon)}
  </button>
`;

export function themeSwitch() {
  return html`
    <div class="theme-switch" role="group" data-i18n-attr="aria-label:theme.label">
      ${THEMES.map(themeButton)}
    </div>
  `;
}
