import { wrapIndex } from '../../utils/wrap-index.js';
import { lightboxState } from './lightbox-state.js';

/** Puts a screenshot of the current list in the dialog. */
export function showShot(index) {
  lightboxState.index = wrapIndex(index, lightboxState.shots.length);

  const shot = lightboxState.shots[lightboxState.index];
  const thumbnail = shot.querySelector('img');
  const title = shot.querySelector('.shot__caption').textContent;
  const image = document.getElementById('lightbox-image');

  image.src = thumbnail.src;
  image.width = thumbnail.getAttribute('width');
  image.height = thumbnail.getAttribute('height');
  image.alt = title;
  document.getElementById('lightbox-caption').textContent = title;
}
