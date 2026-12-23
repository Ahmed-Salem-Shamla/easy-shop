import { nextButton, previousButton } from '../components/arrow-buttons.js';
import { roundButton } from '../components/round-button.js';
import { html } from '../utils/html.js';

export function lightboxDialog() {
  return html`
    <dialog class="lightbox" id="lightbox" aria-labelledby="lightbox-caption">
      <img id="lightbox-image" alt="">
      <div class="lightbox__bar">
        ${previousButton('data-move')}
        <p id="lightbox-caption" aria-live="polite"></p>
        ${nextButton('data-move')}
        ${roundButton({ action: 'data-close', labelKey: 'gallery.close', iconName: 'close' })}
      </div>
    </dialog>
  `;
}
