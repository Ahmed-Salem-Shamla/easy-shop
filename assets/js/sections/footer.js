import { logo } from '../components/logo.js';
import { navigationLinks } from '../components/navigation-links.js';
import { SITE } from '../config/site.js';
import { html } from '../utils/html.js';

export function footerSection() {
  return html`
    <footer class="site-footer">
      <div class="container site-footer__grid">
        ${logo()}
        <nav data-i18n-attr="aria-label:footer.map">${navigationLinks()}</nav>
        <p>
          © ${SITE.year} ${SITE.name}.
          <span data-i18n="footer.by"></span> <bdi>${SITE.author}</bdi>
        </p>
      </div>
    </footer>
  `;
}
