/** Marks the button of the current theme as pressed. */
export function syncThemeButtons() {
  document.querySelectorAll('[data-theme-choice]').forEach((button) => {
    const isCurrent = button.dataset.themeChoice === window.preferences.theme;
    button.setAttribute('aria-pressed', String(isCurrent));
  });
}
