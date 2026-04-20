/**
 * main.js — Runs after all partials are injected.
 * Handles: scroll-reveal, nav shadow-on-scroll, tab switching, lightbox.
 */

/* ── Scroll Reveal ─────────────────────────────────────── */
function initReveal() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!targets.length) return;

  const obs = new IntersectionObserver(
    (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.10 }
  );
  targets.forEach(el => obs.observe(el));
}

/* ── Nav shadow on scroll ──────────────────────────────── */
function initNavScroll() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const handler = () => nav.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', handler, { passive: true });
  handler();
}

/* ── Tab Switcher (generic) ─────────────────────────────── */
function initTabs() {
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const name = group.dataset.tabGroup;

    // Buttons
    document.querySelectorAll(`[data-tab-btn="${name}"]`).forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;

        // Active button
        document.querySelectorAll(`[data-tab-btn="${name}"]`)
          .forEach(b => b.classList.toggle('active', b === btn));

        // Active panel
        document.querySelectorAll(`[data-tab-panel="${name}"]`)
          .forEach(p => p.classList.toggle('active', p.dataset.tab === target));
      });
    });
  });
}

/* ── Lightbox ─────────────────────────────────────────── */
function initLightbox() {
  const lb     = document.getElementById('lightbox');
  const lbImg  = document.getElementById('lightbox-img');
  const lbClose = document.getElementById('lightbox-close');
  if (!lb || !lbImg || !lbClose) return;

  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => {
      lbImg.src = el.dataset.lightbox;
      lb.classList.add('open');
    });
  });

  const close = () => lb.classList.remove('open');
  lbClose.addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/* ── Smooth active nav link highlight ─────────────────── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');
  if (!sections.length || !links.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => obs.observe(s));
}

/* ── Boot ─────────────────────────────────────────────── */
(function init() {
  initReveal();
  initNavScroll();
  initTabs();
  initLightbox();
  initActiveNav();
})();
