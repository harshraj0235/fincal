// Lists the calculator ids whose component renders its own <h1>, so the page wrapper does not add a second one.
// Reads the id -> component mapping from ClientCalculatorDispatcher.tsx and each component's source.
//   node growth/calculator-h1.mjs           write src/data/calculatorsWithOwnH1.json
//   node growth/calculator-h1.mjs --check   fail if the file is out of date
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const OUT = 'src/data/calculatorsWithOwnH1.json';

export function calculatorsWithOwnH1() {
  const d = read('src/app/calculators/[id]/ClientCalculatorDispatcher.tsx');
  const imports = new Map([...d.matchAll(/const (\w+) = dynamic\(\(\) => import\('@\/calculators\/([\w/]+)'\)\)/g)].map((m) => [m[1], m[2]]));
  const ids = [];
  for (const m of d.matchAll(/case '([\w-]+)': return <(\w+)\s*\/>/g)) {
    const file = imports.get(m[2]);
    if (!file) continue;
    const path = ['.tsx', '/index.tsx'].map((x) => `src/calculators/${file}${x}`).find((p) => existsSync(new URL(p, root)));
    if (path && /<h1[\s>]/.test(read(path))) ids.push(m[1]);
  }
  return [...new Set(ids)].sort();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const text = `${JSON.stringify(calculatorsWithOwnH1(), null, 1)}\n`;
  if (process.argv.includes('--check')) {
    if (!existsSync(new URL(OUT, root)) || read(OUT) !== text) { console.error(`${OUT} is out of date: run node growth/calculator-h1.mjs`); process.exit(1); }
    console.log('ok');
  } else {
    writeFileSync(new URL(OUT, root), text);
    console.log(`wrote ${OUT}: ${JSON.parse(text).length} calculators`);
  }
}
