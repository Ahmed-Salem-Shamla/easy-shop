import { devicePreview } from '../components/device-preview.js';
import { orderRoute } from '../components/order-route.js';
import { html } from '../utils/html.js';

export function heroSection() {
  return html`
    <section class="hero" id="top" aria-labelledby="hero-title">
      <div class="container hero__grid">
        <div class="hero__text">
          <h1 id="hero-title" data-i18n="hero.title"></h1>
          <p class="hero__lead" data-i18n="hero.lead"></p>
          <div class="button-row">
            <a class="button button--accent" href="#structure" data-i18n="hero.structure"></a>
            <a class="button button--ghost" href="#gallery" data-i18n="hero.gallery"></a>
          </div>
        </div>
        ${devicePreview()}
      </div>
      ${orderRoute()}
    </section>
  `;
}
