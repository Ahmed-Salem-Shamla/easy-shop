import { html } from '../utils/html.js';

export function galleryTab(group, isSelected) {
  return html`
    <button type="button" role="tab" id="tab-${group}" aria-controls="panel-${group}"
      aria-selected="${String(isSelected)}" ${!isSelected && 'tabindex="-1"'}
      data-i18n="gallery.${group}"></button>
  `;
}
