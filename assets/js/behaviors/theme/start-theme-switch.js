import { revealTheme } from './reveal-theme.js';
import { syncBrowserColor } from './sync-browser-color.js';
import { syncThemeButtons } from './sync-theme-buttons.js';

export function startThemeSwitch() {
  syncThemeButtons();
  syncBrowserColor();
  document.querySelectorAll('[data-theme-choice]').forEach((button) => {
    button.addEventListener('click', () => revealTheme(button.dataset.themeChoice, button));
  });
}
