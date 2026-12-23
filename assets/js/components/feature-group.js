import { html } from '../utils/html.js';

const feature = (id) => html`
  <div>
    <dt data-i18n="features.${id}.title"></dt>
    <dd data-i18n="features.${id}.text"></dd>
  </div>
`;

export function featureGroup({ id, features }) {
  return html`
    <div class="feature-group">
      <h3 class="feature-group__title" data-i18n="features.${id}"></h3>
      <dl class="feature-list">${features.map(feature)}</dl>
    </div>
  `;
}
