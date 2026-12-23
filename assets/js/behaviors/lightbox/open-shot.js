import { lightboxState } from './lightbox-state.js';
import { showShot } from './show-shot.js';

/** Opens a screenshot by name. Previous and next stay inside the same list. */
export function openShot(name) {
  const shot = document.querySelector(`[data-shot="${name}"]`);
  lightboxState.shots = [...shot.closest('.shots').querySelectorAll('[data-shot]')];
  showShot(lightboxState.shots.indexOf(shot));
  document.getElementById('lightbox').showModal();
}
