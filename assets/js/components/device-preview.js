import {
  DASHBOARD_SCREEN, DEVICE_STEPS, FIRST_STEP, PHONE_SCREENS,
} from '../data/order-demo.js';
import { SCREENSHOTS } from '../data/screenshots.js';
import { SYSTEM_NODES } from '../data/structure.js';
import { html } from '../utils/html.js';
import { screenshotPath } from '../utils/screenshot-path.js';

const image = (group, id, attributes = '') => {
  const { width, height } = SCREENSHOTS[group];
  return html`<img ${attributes} src="${screenshotPath(group, id)}" width="${width}" height="${height}" alt="">`;
};

const phoneScreen = ({ screenshot, steps }) => {
  const hidden = steps.includes(FIRST_STEP) ? '' : 'hidden';
  return image('app', screenshot, `data-steps="${steps.join(' ')}" ${hidden}`);
};

const device = (modifier, steps, content) => {
  const active = steps.includes(FIRST_STEP) ? ' is-active' : '';
  return html`
    <div class="device device--${modifier}${active}" data-active-steps="${steps.join(' ')}">
      ${content}
    </div>
  `;
};

/** The dashboard, phone and API that the order demo brings into focus. */
export function devicePreview() {
  return html`
    <div class="devices" id="order-demo-devices" aria-hidden="true">
      ${device('browser', DEVICE_STEPS.dashboard, image('dashboard', DASHBOARD_SCREEN))}
      ${device('phone', DEVICE_STEPS.phone, PHONE_SCREENS.map(phoneScreen))}
      ${device('api', DEVICE_STEPS.api, html`
        <strong>${SYSTEM_NODES.api.technology} API</strong>
        <span>${SYSTEM_NODES.database.technology}</span>
      `)}
    </div>
  `;
}
