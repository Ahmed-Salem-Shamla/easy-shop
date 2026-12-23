import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const OUTPUT = fileURLToPath(new URL('../dist', import.meta.url));

/** One page per language. `folder` is its place in the site, `toRoot` the way back. */
export const PAGES = [
  { language: 'en', direction: 'ltr', locale: 'en_US', folder: '', toRoot: './' },
  { language: 'ar', direction: 'rtl', locale: 'ar_AR', folder: 'ar/', toRoot: '../' },
];

export const DEFAULT_LANGUAGE = 'en';
