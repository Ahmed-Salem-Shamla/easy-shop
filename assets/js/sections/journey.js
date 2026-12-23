import { journeyLane } from '../components/journey-lane.js';
import { sectionHead } from '../components/section-head.js';
import { JOURNEY_LANES } from '../data/journey.js';
import { html } from '../utils/html.js';

export function journeySection() {
  return html`
    <section class="section" id="journey" aria-labelledby="journey-title">
      <div class="container">
        ${sectionHead('journey')}
        <div class="lanes">${JOURNEY_LANES.map(journeyLane)}</div>
      </div>
    </section>
  `;
}
