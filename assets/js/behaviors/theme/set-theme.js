import { syncBrowserColor } from './sync-browser-color.js';
import { syncThemeButtons } from './sync-theme-buttons.js';

export function setTheme(theme) {
  window.preferences.setTheme(theme);
  syncThemeButtons();
  syncBrowserColor();
}
