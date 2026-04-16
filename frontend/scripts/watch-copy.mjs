// Re-copy dist/ → public/ whenever tsc emits updated files.
// Uses fs.watch on the dist/ directory to detect changes.
import { cpSync, existsSync, mkdirSync, watch } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '../dist');
const publicDir = join(__dirname, '../public');

function copyAll() {
  if (!existsSync(distDir)) return;
  cpSync(distDir, publicDir, { recursive: true });
  console.log(`[copy] dist/ → public/ (${new Date().toLocaleTimeString()})`);
}

// Initial copy in case tsc already emitted before this script started
if (existsSync(distDir)) {
  copyAll();
} else {
  mkdirSync(distDir, { recursive: true });
}

let debounce = null;
watch(distDir, { recursive: true }, () => {
  clearTimeout(debounce);
  debounce = setTimeout(copyAll, 150);
});

console.log('[copy] Watching dist/ for changes…');
