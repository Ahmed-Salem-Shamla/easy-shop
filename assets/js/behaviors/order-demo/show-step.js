const includesStep = (list, step) => list.split(' ').includes(step);

function markButton(button, step) {
  if (button.dataset.step === step) button.setAttribute('aria-current', 'step');
  else button.removeAttribute('aria-current');
  button.classList.toggle('is-done', Number(button.dataset.step) < Number(step));
}

/**
 * Moves the order to a step.
 *
 *   data-steps="1 2"          the element is visible during these steps
 *   data-active-steps="3 4"   the device is in focus during these steps
 */
export function showStep(step) {
  document.querySelectorAll('[data-step]').forEach((button) => markButton(button, step));
  document.querySelectorAll('[data-steps]').forEach((element) => {
    element.hidden = !includesStep(element.dataset.steps, step);
  });
  document.querySelectorAll('[data-active-steps]').forEach((device) => {
    device.classList.toggle('is-active', includesStep(device.dataset.activeSteps, step));
  });
}
