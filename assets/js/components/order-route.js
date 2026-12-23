import { FIRST_STEP, ORDER_STEPS } from '../data/order-demo.js';
import { html } from '../utils/html.js';

const stepNumber = (index) => index + 1;

const stepButton = (id, index) => html`
  <li>
    <button class="route__step" type="button" data-step="${stepNumber(index)}"
      ${stepNumber(index) === FIRST_STEP && 'aria-current="step"'}>
      <span data-i18n="route.${id}.title"></span>
    </button>
  </li>
`;

const stepCaption = (id, index) => html`
  <p data-steps="${stepNumber(index)}" ${stepNumber(index) !== FIRST_STEP && 'hidden'}
    data-i18n="route.${id}.text"></p>
`;

export function orderRoute() {
  return html`
    <div class="container route" id="order-demo">
      <h2 class="route__title" data-i18n="route.title"></h2>
      <ol class="route__steps">${ORDER_STEPS.map(stepButton)}</ol>
      <div class="route__caption" aria-live="polite">${ORDER_STEPS.map(stepCaption)}</div>
    </div>
  `;
}
