import { build } from 'esbuild';
import { compile } from 'tailwindcss';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, copyFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist-offline');
mkdirSync(out, { recursive: true });
const require = createRequire(import.meta.url);

await build({
  entryPoints: [join(root, 'src/main.tsx')],
  bundle: true,
  minify: true,
  format: 'esm',
  jsx: 'automatic',
  target: 'es2022',
  outfile: join(out, 'app.js'),
  define: { 'process.env.NODE_ENV': '"production"' },
  nodePaths: ['/opt/npm-tools/node_modules', join(root, 'node_modules')],
  loader: { '.css': 'empty' },
  logLevel: 'warning',
});

const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    statSync(p).isDirectory() ? walk(p) : /\.(tsx?|html)$/.test(f) && files.push(p);
  }
})(join(root, 'src'));
files.push(join(root, 'index.html'));
const candidates = new Set();
for (const f of files) for (const m of readFileSync(f, 'utf8').matchAll(/[A-Za-z0-9_:\-\/\[\]\.\(\)%#!]+/g)) candidates.add(m[0]);

const twDir = dirname(require.resolve('tailwindcss/package.json'));
const css = readFileSync(join(root, 'src/index.css'), 'utf8');
const compiler = await compile(css, {
  base: root,
  loadStylesheet: async (id, base) => {
    if (id === 'tailwindcss') return { path: 'virtual:tailwindcss/index.css', base, content: readFileSync(join(twDir, 'index.css'), 'utf8') };
    throw new Error('cannot load ' + id);
  },
});
writeFileSync(join(out, 'app.css'), compiler.build([...candidates]));

let html = readFileSync(join(root, 'index.html'), 'utf8').replace('/src/main.tsx', './app.js').replace('</head>', '<link rel="stylesheet" href="./app.css" /></head>');
writeFileSync(join(out, 'index.html'), html);
console.log('built dist-offline/ (js, css, html)');
