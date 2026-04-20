

function hideLoader() {
  const loader = document.getElementById('app-loading');
  if (!loader) return;
  clearTimeout(window._loaderFallback);
  loader.classList.add('hidden');
  setTimeout(() => loader.remove(), 400);
}

window._loaderFallback = setTimeout(hideLoader, 5000);

window.hideAppLoader = hideLoader;