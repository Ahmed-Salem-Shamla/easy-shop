import { contactSection } from '../sections/contact.js';
import { featuresSection } from '../sections/features.js';
import { footerSection } from '../sections/footer.js';
import { gallerySection } from '../sections/gallery.js';
import { headerSection } from '../sections/header.js';
import { heroSection } from '../sections/hero.js';
import { journeySection } from '../sections/journey.js';
import { lightboxDialog } from '../sections/lightbox.js';
import { overviewSection } from '../sections/overview.js';
import { structureSection } from '../sections/structure.js';
import { html } from '../utils/html.js';

/**
 * The page outline. Reorder the sections here.
 * Used by the browser during development and by scripts/build.js for the live site.
 */
export function pageMarkup({ languageLink } = {}) {
  return html`
    <a class="skip-link" href="#main" data-i18n="nav.skip"></a>
    ${headerSection({ languageLink })}
    <main id="main">
      ${heroSection()}
      ${overviewSection()}
      ${structureSection()}
      ${featuresSection()}
      ${gallerySection()}
      ${journeySection()}
      ${contactSection()}
    </main>
    ${footerSection()}
    ${lightboxDialog()}
  `;
}
