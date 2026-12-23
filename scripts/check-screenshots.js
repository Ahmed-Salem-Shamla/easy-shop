import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { SCREENSHOTS } from '../assets/js/data/screenshots.js';
import { screenshotPath, smallScreenshotPath } from '../assets/js/utils/screenshot-path.js';
import { ROOT } from './config.js';

/** Stops the build if a screenshot, or its small version, is missing. */
export function checkScreenshots() {
  const missing = Object.entries(SCREENSHOTS)
    .flatMap(([group, { ids }]) => ids.flatMap((id) => [
      screenshotPath(group, id),
      smallScreenshotPath(group, id),
    ]))
    .filter((path) => !existsSync(join(ROOT, path)));
  if (missing.length) throw new Error(`Missing images:\n${missing.join('\n')}`);
}
