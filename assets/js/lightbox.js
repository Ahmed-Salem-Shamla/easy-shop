/* =========================================================
   lightbox.js — Image lightbox overlay
   (was accidentally overwritten with nav-active code — now fixed)
   ========================================================= */

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const img      = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lb-close');
  if (!lightbox || !img) return;

  function openLightbox(src, alt) {
    img.src = src;
    img.alt = alt || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    img.src = '';
  }

  // Cards with data-lightbox attribute open the full image
  document.querySelectorAll('[data-lightbox]').forEach(card => {
    card.addEventListener('click', () => {
      const src = card.dataset.lightbox;
      const alt = card.querySelector('img')?.alt || '';
      openLightbox(src, alt);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  // Click outside image closes it
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  // Escape key closes it
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
}

window.initLightbox = initLightbox;