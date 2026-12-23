import { startScrollButtons } from '../behaviors/gallery/start-scroll-buttons.js';
import { startTabs } from '../behaviors/gallery/start-tabs.js';
import { startLanguageToggle } from '../behaviors/language/start-language-toggle.js';
import { startLightbox } from '../behaviors/lightbox/start-lightbox.js';
import { startCurrentSection } from '../behaviors/navigation/start-current-section.js';
import { startMenu } from '../behaviors/navigation/start-menu.js';
import { startOrderDemo } from '../behaviors/order-demo/start-order-demo.js';
import { startThemeSwitch } from '../behaviors/theme/start-theme-switch.js';

/** Connects the events. Needs the page to be rendered first. */
export function startBehaviors() {
  startLanguageToggle();
  startThemeSwitch();
  startMenu();
  startCurrentSection();
  startOrderDemo();
  startTabs();
  startScrollButtons();
  startLightbox();
}
