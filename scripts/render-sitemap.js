import { PAGES } from './config.js';
import { pageUrl } from './page-url.js';

export function renderSitemap() {
  const alternates = PAGES.map((page) => (
    `    <xhtml:link rel="alternate" hreflang="${page.language}" href="${pageUrl(page)}"/>`
  )).join('\n');
  const entries = PAGES.map((page) => (
    `  <url>\n    <loc>${pageUrl(page)}</loc>\n${alternates}\n  </url>`
  )).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`;
}
