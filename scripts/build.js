/** Writes the live site to dist/: one complete page per language, the assets and the sitemap. */
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import { bundleCss } from './bundle-css.js';
import { checkLocales } from './check-locales.js';
import { checkScreenshots } from './check-screenshots.js';
import { OUTPUT, PAGES, ROOT } from './config.js';
import { renderDocument } from './render-document.js';
import { renderSitemap } from './render-sitemap.js';
import { versionFolders } from './version-folders.js';

checkLocales();
checkScreenshots();

await rm(OUTPUT, { recursive: true, force: true });
await cp(join(ROOT, 'assets'), join(OUTPUT, 'assets'), { recursive: true });
await bundleCss(join(OUTPUT, 'assets/css'));
const folders = await versionFolders(join(OUTPUT, 'assets'), ['css', 'js']);

const template = (await readFile(join(ROOT, 'index.html'), 'utf8')).replaceAll('\r\n', '\n');
for (const page of PAGES) {
  await mkdir(join(OUTPUT, page.folder), { recursive: true });
  await writeFile(join(OUTPUT, page.folder, 'index.html'), renderDocument(template, page, folders));
}

await writeFile(join(OUTPUT, 'sitemap.xml'), renderSitemap());

console.log(`Built ${PAGES.map(({ folder }) => `/${folder}`).join(' and ')} in dist/`);
