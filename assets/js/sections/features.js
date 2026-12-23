import { featureGroup } from '../components/feature-group.js';
import { sectionHead } from '../components/section-head.js';
import { FEATURE_GROUPS } from '../data/features.js';
import { html } from '../utils/html.js';

export function featuresSection() {
  return html`
    <section class="section" id="features" aria-labelledby="features-title">
      <div class="container">
        ${sectionHead('features', { hasLead: false })}
        ${FEATURE_GROUPS.map(featureGroup)}
      </div>
    </section>
  `;
}
