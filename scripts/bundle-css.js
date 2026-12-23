import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const IMPORT = /@import url\("([^"]+)"\)(?: layer\((\w+)\))?;/g;

/** Joins every file that main.css imports into main.css, so the browser makes one request. */
export async function bundleCss(folder) {
  const entry = join(folder, 'main.css');
  let css = await readFile(entry, 'utf8');

  for (const [statement, file, layer] of [...css.matchAll(IMPORT)]) {
    const content = (await readFile(join(folder, file), 'utf8')).trim();
    // Only fonts.css has relative URLs, and it sits next to main.css, so they stay valid.
    if (file.includes('/') && content.includes('url(')) {
      throw new Error(`${file}: url() is only supported in files next to main.css`);
    }
    css = css.replace(statement, () => (layer ? `@layer ${layer} {\n${content}\n}` : content));
  }

  await Promise.all((await readdir(folder))
    .filter((name) => name !== 'main.css')
    .map((name) => rm(join(folder, name), { recursive: true })));
  await writeFile(entry, css);
}
