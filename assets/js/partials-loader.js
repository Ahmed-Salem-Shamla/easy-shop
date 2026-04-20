
(function () {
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

  const root = document.getElementById('page-root');
  if (!root) return;

  Promise.all(PARTIALS.map(url => fetch(url).then(r => r.text())))
    .then(htmlFragments => {
      root.innerHTML = htmlFragments.join('\n');

      document.dispatchEvent(new Event('partials:loaded'));
    })
    .catch(err => {
      console.error('[partials-loader] Failed to load a partial:', err);
    });
})();
