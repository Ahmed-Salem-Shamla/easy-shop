/**
 * loader.js — Fetches and injects HTML partials into the page.
 * Each partial maps to a placeholder <div> by ID.
 */

const PARTIALS = [
  { id: 'partial-nav',         file: 'partials/nav.html' },
  { id: 'partial-hero',        file: 'partials/hero.html' },
  { id: 'partial-trust',       file: 'partials/trust.html' },
  { id: 'partial-overview',    file: 'partials/overview.html' },
  { id: 'partial-features',    file: 'partials/features.html' },
  { id: 'partial-screenshots', file: 'partials/screenshots.html' },
  { id: 'partial-experience',  file: 'partials/experience.html' },
  { id: 'partial-stack',       file: 'partials/stack.html' },
  { id: 'partial-cta',         file: 'partials/cta.html' },
  { id: 'partial-footer',      file: 'partials/footer.html' },
];

async function loadPartial(id, file) {
  const el = document.getElementById(id);
  if (!el) return;
  try {
    const res = await fetch(file);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    el.outerHTML = await res.text();
  } catch (err) {
    console.error(`[loader] Failed to load ${file}:`, err);
  }
}

async function bootstrap() {
  // Load all partials in parallel
  await Promise.all(PARTIALS.map(({ id, file }) => loadPartial(id, file)));

  // Hide loading screen
  const loading = document.getElementById('app-loading');
  if (loading) loading.remove();

  // Show content
  const content = document.getElementById('app-content');
  if (content) content.style.visibility = 'visible';

  // Kick off main interactions AFTER DOM is fully populated
  const mainScript = document.createElement('script');
  mainScript.src = 'js/main.js';
  document.body.appendChild(mainScript);
}

bootstrap();
