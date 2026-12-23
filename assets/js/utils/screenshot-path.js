import { SCREENSHOTS_FOLDER } from '../config/paths.js';

export const screenshotPath = (group, id) => `${SCREENSHOTS_FOLDER}/${group}/${id}.webp`;
