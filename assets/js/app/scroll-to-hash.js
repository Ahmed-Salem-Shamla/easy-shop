/** The browser looks for the #section before the page is rendered, so go there again. */
export function scrollToHash() {
  if (!location.hash) return;
  document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
}
