import { html } from '../utils/html.js';
import { icon } from './icon.js';

/** `action` is the data attribute that a behavior listens for, such as data-close. */
export function roundButton({ action, labelKey, iconName, iconClass }) {
  return html`
    <button class="round-button" type="button" ${action} data-i18n-attr="aria-label:${labelKey}">
      ${icon(iconName, iconClass)}
    </button>
  `;
}
