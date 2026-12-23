import { SCREENSHOTS } from '../data/screenshots.js';
import { html } from '../utils/html.js';
import { screenshotImage } from './screenshot-image.js';

/** Shown width, as set in css/sections/gallery.css. */
const CARD_SIZES = {
  app: '(max-width: 55rem) 11rem, 15rem',
  dashboard: '(max-width: 53rem) 82vw, 44rem',
};

const screenshotCard = (group) => (id) => html`
  <li>
    <button class="shot" type="button" data-shot="${group}-${id}">
      ${screenshotImage({ group, id, sizes: CARD_SIZES[group], attributes: 'loading="lazy"' })}
      <span class="shot__caption" data-i18n="shot.${group}.${id}"></span>
    </button>
  </li>
`;

export function galleryPanel(group, isSelected) {
  return html`
    <div class="gallery__panel" role="tabpanel" id="panel-${group}"
      aria-labelledby="tab-${group}" ${!isSelected && 'hidden'}>
      <ul class="shots shots--${group}">
        ${SCREENSHOTS[group].ids.map(screenshotCard(group))}
      </ul>
    </div>
  `;
}
