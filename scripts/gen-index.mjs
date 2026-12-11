import { readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'species');
const groups = ['reptiles', 'amphibians', 'mammals', 'birds', 'fish', 'arthropods', 'crustaceans'];

for (const g of groups) {
  const dir = join(root, g);
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
    .sort();
  const ident = (f) => 'f_' + f.replace(/\.ts$/, '').replace(/[^a-zA-Z0-9]/g, '_');
  const lines = [
    "import type { SpeciesRecord } from '../../types';",
    ...files.map((f) => `import ${ident(f)} from './${f.replace(/\.ts$/, '')}';`),
    '',
    `const ${g}: SpeciesRecord[] = [${files.map((f) => `...${ident(f)}`).join(', ')}];`,
    '',
    `export default ${g};`,
    '',
  ];
  writeFileSync(join(dir, 'index.ts'), lines.join('\n'));
}
console.log('index files regenerated');
