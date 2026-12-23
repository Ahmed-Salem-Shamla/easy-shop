import { ICON_SPRITE } from '../config/paths.js';
import { html } from '../utils/html.js';

/** `name` is a symbol id in the sprite file. */
export function icon(name, className = '') {
  const classes = ['icon', className].filter(Boolean).join(' ');
  return html`<svg class="${classes}" aria-hidden="true"><use href="${ICON_SPRITE}#${name}"/></svg>`;
}
