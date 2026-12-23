import { html } from '../utils/html.js';

const journeyStep = (id) => html`
  <li>
    <h4 data-i18n="journey.${id}.title"></h4>
    <p data-i18n="journey.${id}.text"></p>
  </li>
`;

export function journeyLane({ id, steps }) {
  return html`
    <div class="lane lane--${id}">
      <h3 class="lane__title" data-i18n="journey.${id}"></h3>
      <ol class="lane__steps">${steps.map(journeyStep)}</ol>
    </div>
  `;
}
