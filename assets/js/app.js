/* =========================================================
   app.js — Single boot orchestrator
   Loads all partials → then loads all feature scripts →
   then calls each init function in order.
   ========================================================= */

const PARTIALS = [
  'assets/partials/loading.html',
  'assets/partials/navbar.html',
  'assets/partials/hero.html',
  'assets/partials/overview.html',
  'assets/partials/features.html',
  'assets/partials/screenshots.html',
  'assets/partials/experience.html',
  'assets/partials/stack.html',
  'assets/partials/contact.html',
  'assets/partials/footer.html',
];

const SCRIPTS = [
  'assets/js/i18n.js',
  'assets/js/loading.js',
  'assets/js/navbar.js',
  'assets/js/tabs.js',
  'assets/js/lightbox.js',
  'assets/js/reveal.js',
  'assets/js/nav-active.js',
];

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error('Failed to load: ' + src));
    document.body.appendChild(s);
  });
}

async function bootApp() {
  const root = document.getElementById('page-root');
  if (!root) { console.error('[app] #page-root not found'); return; }

  try {
    // ── 1. Fetch & inject all partials sequentially (preserves order) ──
    for (const url of PARTIALS) {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch: ' + url);
      const html = await res.text();
      const wrapper = document.createElement('div');
      wrapper.innerHTML = html;
      root.append(...wrapper.childNodes);
    }

    // ── 2. Load all feature scripts sequentially ──
    for (const src of SCRIPTS) {
      await loadScript(src);
    }

    // ── 3. Initialise every feature (order matters) ──
    if (window.initI18n)      window.initI18n();
    if (window.initNavbar)    window.initNavbar();
    if (window.initTabs)      window.initTabs();
    if (window.initLightbox)  window.initLightbox();
    if (window.initReveal)    window.initReveal();
    if (window.initNavActive) window.initNavActive();
    if (window.hideAppLoader) window.hideAppLoader();

  } catch (err) {
    console.error('[app] Boot error:', err);
  }
}

bootApp();