import { STATS } from '../data/stats.js';
import { html } from '../utils/html.js';

const stat = ({ id, value }) => html`
  <div><dt data-i18n="stats.${id}"></dt><dd dir="ltr">${value}</dd></div>
`;

export function statList() {
  return html`<dl class="stats">${STATS.map(stat)}</dl>`;
}
