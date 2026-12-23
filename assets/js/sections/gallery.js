import { nextButton, previousButton } from '../components/arrow-buttons.js';
import { galleryPanel } from '../components/gallery-panel.js';
import { galleryTab } from '../components/gallery-tab.js';
import { sectionHead } from '../components/section-head.js';
import { SCREENSHOTS } from '../data/screenshots.js';
import { html } from '../utils/html.js';

export function gallerySection() {
  const groups = Object.keys(SCREENSHOTS);
  const isFirst = (index) => index === 0;

  return html`
    <section class="section section--tinted" id="gallery" aria-labelledby="gallery-title">
      <div class="container">
        ${sectionHead('gallery')}
        <div class="gallery__bar">
          <div class="tabs" role="tablist" aria-labelledby="gallery-title">
            ${groups.map((group, index) => galleryTab(group, isFirst(index)))}
          </div>
          <div class="gallery__arrows">
            ${previousButton('data-scroll')}
            ${nextButton('data-scroll')}
          </div>
        </div>
      </div>
      ${groups.map((group, index) => galleryPanel(group, isFirst(index)))}
    </section>
  `;
}
