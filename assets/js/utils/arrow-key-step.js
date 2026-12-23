import { isRtl } from './is-rtl.js';

const KEY_STEPS = { ArrowRight: 1, ArrowLeft: -1 };

/** Turns an arrow key into a step: 1 forward, -1 back, 0 for any other key. */
export function arrowKeyStep(key) {
  const step = KEY_STEPS[key] ?? 0;
  return isRtl() ? -step : step;
}
