import { CURRENT_SECTION_MARGIN } from '../../config/behavior.js';

/** Marks the menu link of the section in the middle of the screen. */
export function startCurrentSection() {
  const links = [...document.querySelectorAll('#site-nav a')];

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      const link = links.find((item) => item.hash === `#${target.id}`);
      if (isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: CURRENT_SECTION_MARGIN });

  links.forEach((link) => observer.observe(document.querySelector(link.hash)));
}
