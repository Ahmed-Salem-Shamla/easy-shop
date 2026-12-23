import { SCREENSHOTS } from '../data/screenshots.js';
import { SYSTEM_NODES } from '../data/structure.js';
import { html } from '../utils/html.js';

const screenshotChip = (group) => (id) => html`
  <li>
    <button class="chip chip--link" type="button"
      data-open-shot="${group}-${id}" data-i18n="shot.${group}.${id}"></button>
  </li>
`;

const textChip = (nodeId) => (item) => html`
  <li class="chip" data-i18n="structure.${nodeId}.${item}"></li>
`;

/** One box of the system map. */
export function systemNode(id) {
  const { technology, hasText, screenshots, items } = SYSTEM_NODES[id];
  return html`
    <article class="node node--${id}">
      <h3 data-i18n="structure.${id}.title"></h3>
      <p class="node__tech" dir="ltr">${technology}</p>
      ${hasText && html`<p data-i18n="structure.${id}.text"></p>`}
      <ul class="chips">
        ${screenshots && SCREENSHOTS[screenshots].ids.map(screenshotChip(screenshots))}
        ${items.map(textChip(id))}
      </ul>
    </article>
  `;
}
