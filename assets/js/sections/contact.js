import { contactLink } from '../components/contact-link.js';
import { CONTACTS } from '../data/contacts.js';
import { html } from '../utils/html.js';

export function contactSection() {
  return html`
    <section class="contact" id="contact" aria-labelledby="contact-title">
      <div class="container contact__grid">
        <div>
          <h2 id="contact-title" data-i18n="contact.title"></h2>
          <p data-i18n="contact.lead"></p>
        </div>
        <address class="contact__links">${CONTACTS.map(contactLink)}</address>
      </div>
    </section>
  `;
}
