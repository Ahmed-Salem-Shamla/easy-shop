import { pageMarkup } from '../assets/js/app/page-markup.js';
import { SITE } from '../assets/js/config/site.js';
import { LOCALES } from '../assets/js/locales/index.js';
import { DEFAULT_LANGUAGE, PAGES } from './config.js';
import { pageUrl } from './page-url.js';
import { translateMarkup } from './translate-markup.js';

/** Replaces text that must exist, so a change in index.html cannot break the build silently. */
function replaceRequired(source, target, replacement) {
  const found = typeof target === 'string' ? source.includes(target) : target.test(source);
  if (!found) throw new Error(`index.html no longer contains: ${target}`);
  return source.replaceAll(target, () => replacement);
}

/** Tells search engines that the pages are the same content in different languages. */
function alternateLinks() {
  const link = (language, page) => (
    `  <link rel="alternate" hreflang="${language}" href="${pageUrl(page)}">`
  );
  const defaultPage = PAGES.find(({ language }) => language === DEFAULT_LANGUAGE);
  return [
    ...PAGES.map((page) => link(page.language, page)),
    link('x-default', defaultPage),
  ].join('\n');
}

function languageLinkFrom(page) {
  const other = PAGES.find(({ language }) => language !== page.language);
  return { language: other.language, href: page.toRoot + other.folder };
}

/**
 * Turns the development index.html into the finished page of one language.
 * `folders` holds the versioned names of the css and js folders.
 */
export function renderDocument(template, page, folders) {
  const { language, direction, toRoot } = page;
  const other = PAGES.find((item) => item !== page);
  const body = pageMarkup({ languageLink: languageLinkFrom(page) });
  const canonical = `<link rel="canonical" href="${SITE.url}">`;

  let result = template;
  const replace = (target, replacement) => {
    result = replaceRequired(result, target, replacement);
  };

  replace('<html lang="en" dir="ltr">', `<html lang="${language}" dir="${direction}" data-page-language="${language}">`);
  replace(canonical, `<link rel="canonical" href="${pageUrl(page)}">\n${alternateLinks()}`);
  replace(`og:url" content="${SITE.url}"`, `og:url" content="${pageUrl(page)}"`);
  replace(`"url": "${SITE.url}"`, `"url": "${pageUrl(page)}",\n    "inLanguage": "${language}"`);
  replace('og:locale" content="en_US"', `og:locale" content="${page.locale}"`);
  replace('og:locale:alternate" content="ar_AR"', `og:locale:alternate" content="${other.locale}"`);
  replace(
    `"description": ${JSON.stringify(LOCALES[DEFAULT_LANGUAGE]['meta.description'])}`,
    `"description": ${JSON.stringify(LOCALES[language]['meta.description'])}`,
  );
  replace(/\n\s*<!-- Development page:[\s\S]*<\/div>\n/g, `\n<div id="app" data-prerendered>${body}</div>\n`);

  return translateMarkup(result, language)
    .replace(/="assets\/(css|js)\//g, (match, folder) => `="assets/${folders[folder]}/`)
    .replace(/(src|srcset|href)="assets\//g, `$1="${toRoot}assets/`)
    .replace(/w, assets\//g, `w, ${toRoot}assets/`)
    .replace(/\n\s*(?=\n)/g, '');
}
