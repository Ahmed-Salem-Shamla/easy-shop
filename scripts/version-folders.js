import { createHash } from 'node:crypto';
import { readdir, readFile, rename } from 'node:fs/promises';
import { join } from 'node:path';

const HASH_LENGTH = 8;

async function hashFolder(folder) {
  const entries = await readdir(folder, { recursive: true, withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name))
    .sort();

  const hash = createHash('sha256');
  for (const file of files) hash.update(await readFile(file));
  return hash.digest('hex').slice(0, HASH_LENGTH);
}

/**
 * Renames folders after their content, such as css to css-1a2b3c4d. A new version gets a
 * new address, so a browser can never mix the new page with old files from its cache.
 * Returns the new names: { css: 'css-1a2b3c4d' }
 */
export async function versionFolders(parent, names) {
  const versioned = {};
  for (const name of names) {
    versioned[name] = `${name}-${await hashFolder(join(parent, name))}`;
    await rename(join(parent, name), join(parent, versioned[name]));
  }
  return versioned;
}
