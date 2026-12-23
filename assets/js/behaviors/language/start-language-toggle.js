const otherLanguage = () => (window.preferences.language === 'ar' ? 'en' : 'ar');

/** Saves the choice. A link then opens the other page; a button translates this one. */
export function startLanguageToggle() {
  const toggle = document.getElementById('language-toggle');

  toggle.addEventListener('click', async () => {
    if (toggle.matches('a')) {
      window.preferences.saveLanguage(otherLanguage());
      return;
    }
    window.preferences.setLanguage(otherLanguage());
    const { translatePage } = await import('./translate-page.js');
    translatePage();
  });
}
