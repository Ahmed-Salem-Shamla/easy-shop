import { arrowKeyStep } from '../../utils/arrow-key-step.js';
import { lightboxState } from './lightbox-state.js';
import { openShot } from './open-shot.js';
import { showShot } from './show-shot.js';

export function startLightbox() {
  const dialog = document.getElementById('lightbox');
  const moveBy = (step) => showShot(lightboxState.index + step);

  document.querySelectorAll('[data-shot]').forEach((shot) => {
    shot.addEventListener('click', () => openShot(shot.dataset.shot));
  });
  document.querySelectorAll('[data-open-shot]').forEach((chip) => {
    chip.addEventListener('click', () => openShot(chip.dataset.openShot));
  });

  dialog.addEventListener('click', (event) => {
    const moveButton = event.target.closest('[data-move]');
    if (moveButton) moveBy(Number(moveButton.dataset.move));
    else if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    const step = arrowKeyStep(event.key);
    if (step) moveBy(step);
  });
}
