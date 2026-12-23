import { GALLERY_SCROLL_RATIO } from '../../config/behavior.js';
import { isRtl } from '../../utils/is-rtl.js';

export function startScrollButtons() {
  document.querySelectorAll('[data-scroll]').forEach((button) => {
    button.addEventListener('click', () => {
      const list = document.querySelector('.gallery__panel:not([hidden]) .shots');
      const direction = Number(button.dataset.scroll) * (isRtl() ? -1 : 1);
      list.scrollBy({ left: direction * list.clientWidth * GALLERY_SCROLL_RATIO });
    });
  });
}
