import { statList } from '../components/stat-list.js';
import { html } from '../utils/html.js';

export function overviewSection() {
  return html`
    <section class="section" id="overview" aria-labelledby="overview-title">
      <div class="container overview">
        <h2 id="overview-title" data-i18n="overview.title"></h2>
        <div class="overview__text">
          <p data-i18n="overview.p1"></p>
          <p data-i18n="overview.p2"></p>
        </div>
        ${statList()}
      </div>
    </section>
  `;
}
