import { SCREENSHOTS } from '../data/screenshots.js';
import { html } from '../utils/html.js';
import { screenshotPath, smallScreenshotPath } from '../utils/screenshot-path.js';

/** `sizes` tells the browser how wide the image is shown, so it can pick the right file. */
export function screenshotImage({ group, id, sizes, attributes = '' }) {
  const { width, height, smallWidth } = SCREENSHOTS[group];
  const large = screenshotPath(group, id);
  const small = smallScreenshotPath(group, id);
  return html`
    <img ${attributes} src="${large}" srcset="${small} ${smallWidth}w, ${large} ${width}w"
      sizes="${sizes}" width="${width}" height="${height}" alt="">
  `;
}
