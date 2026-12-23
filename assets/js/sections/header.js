import { languageButton } from '../components/language-button.js';
import { logo } from '../components/logo.js';
import { menuButton } from '../components/menu-button.js';
import { navigationLinks } from '../components/navigation-links.js';
import { themeSwitch } from '../components/theme-switch.js';
import { html } from '../utils/html.js';

export function headerSection({ languageLink } = {}) {
  return html`
    <header class="site-header">
      <div class="container site-header__bar">
        ${logo()}
        <nav class="site-nav" id="site-nav" data-i18n-attr="aria-label:nav.label">
          ${navigationLinks()}
        </nav>
        ${languageButton(languageLink)}
        ${themeSwitch()}
        ${menuButton()}
      </div>
    </header>
  `;
}
