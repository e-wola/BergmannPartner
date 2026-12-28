// node src/scene3d/bundle.mjs (from the client folder). First time: npm install inside src/scene3d
import { createRequire } from 'node:module';
import fs from 'node:fs';
const { build } = createRequire(new URL('./package.json', import.meta.url))('esbuild');
await build({ entryPoints: ['src/scene3d/block.js'], bundle: true, minify: true, format: 'esm', target: 'es2020', outfile: 'site/js/block.js', legalComments: 'none' });
console.log('block.js', fs.statSync('site/js/block.js').size);
