// Copy entire dist/ tree into public/ so all relative ES module imports resolve in the browser.
// TypeScript compiles to dist/ preserving subdirectory structure; the browser needs every
// module file (core/, systems/, entities/, ui/, input/) available alongside main.js.
import { cpSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '../dist');
const publicDir = join(__dirname, '../public');

if (existsSync(distDir)) {
  cpSync(distDir, publicDir, { recursive: true });
  console.log('Copied dist/ → public/');
} else {
  console.warn('dist/ not found; run tsc first.');
}
