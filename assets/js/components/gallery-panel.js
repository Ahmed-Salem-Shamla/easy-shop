import { SCREENSHOTS } from '../data/screenshots.js';
import { html } from '../utils/html.js';
import { screenshotPath } from '../utils/screenshot-path.js';

const screenshotCard = (group, { width, height }) => (id) => html`
  <li>
    <button class="shot" type="button" data-shot="${group}-${id}">
      <img src="${screenshotPath(group, id)}" width="${width}" height="${height}" alt="" loading="lazy">
      <span class="shot__caption" data-i18n="shot.${group}.${id}"></span>
    </button>
  </li>
`;

export function galleryPanel(group, isSelected) {
  const screenshots = SCREENSHOTS[group];
  return html`
    <div class="gallery__panel" role="tabpanel" id="panel-${group}"
      aria-labelledby="tab-${group}" ${!isSelected && 'hidden'}>
      <ul class="shots shots--${group}">
        ${screenshots.ids.map(screenshotCard(group, screenshots))}
      </ul>
    </div>
  `;
}
