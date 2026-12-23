/**
 * Visitor preferences: theme and language.
 *
 * Runs in <head>, before the first paint. The only file that reads or writes storage.
 *
 * Theme:    saved choice, otherwise "system" (CSS follows the device by itself).
 * Language: ?lang= in the URL, then the saved choice, then the browser, then English.
 *
 * On the live site each language has its own page (data-page-language). The English
 * page is the site's front door, so it sends Arabic visitors to theirs. The Arabic
 * page never redirects: whoever opens its link, search engines included, stays there.
 */
(() => {
  const config = window.PREFERENCES_CONFIG;
  const root = document.documentElement;

  // Storage can be blocked (private mode, sandboxed frames), so it must never throw.
  const read = (key) => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const save = (key, value) => {
    try { localStorage.setItem(key, value); } catch { /* the choice lasts for this visit */ }
  };

  const detectTheme = () => {
    const saved = read(config.storageKeys.theme);
    return config.themes.includes(saved) ? saved : config.defaultTheme;
  };

  const detectLanguage = () => {
    const candidates = [
      new URLSearchParams(location.search).get(config.languageParameter),
      read(config.storageKeys.language),
      ...(navigator.languages ?? [navigator.language]),
    ];
    return candidates
      .map((value) => value?.toLowerCase().split('-')[0])
      .find((value) => config.languages.includes(value)) ?? config.defaultLanguage;
  };

  const applyTheme = (theme) => {
    if (theme === 'system') delete root.dataset.theme;
    else root.dataset.theme = theme;
  };

  const applyLanguage = (language) => {
    root.lang = language;
    root.dir = config.rtlLanguages.includes(language) ? 'rtl' : 'ltr';
  };

  const { pageLanguage } = root.dataset;

  const redirectToLanguagePage = () => {
    if (pageLanguage !== config.defaultLanguage) return;
    const language = detectLanguage();
    if (language === pageLanguage) return;

    const page = new URL(`${language}/`, location.href);
    // Coming from that page means the visitor just chose this one.
    if (document.referrer.split(/[?#]/)[0] === page.href) return;
    page.hash = location.hash;
    location.replace(page);
  };

  window.preferences = {
    theme: detectTheme(),
    language: pageLanguage ?? detectLanguage(),

    setTheme(theme) {
      this.theme = theme;
      save(config.storageKeys.theme, theme);
      applyTheme(theme);
    },

    saveLanguage(language) {
      save(config.storageKeys.language, language);
    },

    setLanguage(language) {
      this.language = language;
      this.saveLanguage(language);
      applyLanguage(language);
    },
  };

  redirectToLanguagePage();
  applyTheme(window.preferences.theme);
  applyLanguage(window.preferences.language);
})();
