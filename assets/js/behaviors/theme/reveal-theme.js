import { THEME_REVEAL_MS } from '../../config/behavior.js';
import { setTheme } from './set-theme.js';

const canAnimate = () => Boolean(document.startViewTransition)
  && !matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The circle that starts at the button and ends when it covers the farthest corner. */
function circleFrom(button) {
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  return [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`];
}

/** Changes the theme inside a circle that grows from the pressed button. */
export async function revealTheme(theme, button) {
  if (!canAnimate()) {
    setTheme(theme);
    return;
  }

  try {
    await document.startViewTransition(() => setTheme(theme)).ready;
    document.documentElement.animate(
      { clipPath: circleFrom(button) },
      {
        duration: THEME_REVEAL_MS,
        easing: 'ease-out',
        pseudoElement: '::view-transition-new(root)',
      },
    );
  } catch {
    // The browser skipped the animation (hidden tab, quick second click). The theme still changes.
  }
}
