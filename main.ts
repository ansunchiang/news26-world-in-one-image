import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceImage = new URL('./entry.png', import.meta.url);
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDirectory, { recursive: true });
copyFileSync(sourceImage, join(outputDirectory, 'entry.png'));
