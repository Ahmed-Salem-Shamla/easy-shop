const tags = [...document.querySelectorAll('meta[name="theme-color"]')];
const [light, dark] = tags.map((tag) => tag.content);

/** Browser bar: both tags take the chosen color, or go back to following the device. */
export function syncBrowserColor() {
  const chosen = { light, dark }[window.preferences.theme];
  tags.forEach((tag, index) => { tag.content = chosen ?? [light, dark][index]; });
}
