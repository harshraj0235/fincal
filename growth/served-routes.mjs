// Snapshot of every page the production build serves, from Next's prerender manifest. The site deploys as a
// static export, so this list is exactly what exists on moneycal.in. growth/redirects.mjs uses it to decide
// whether a URL is served; the deploy workflow rebuilds and runs `--check` so the snapshot cannot go stale.
//   node growth/served-routes.mjs           write growth/data/served-routes.json (after `next build`)
//   node growth/served-routes.mjs --check   fail if the snapshot differs from the current build
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const MANIFEST = '.next/prerender-manifest.json';
const OUT = 'growth/data/served-routes.json';

export function routesFromBuild() {
  const m = JSON.parse(readFileSync(MANIFEST, 'utf8'));
  return [...new Set(Object.keys(m.routes)
    .filter((r) => !/^\/(_not-found|_global-error|_error|404|500)$/.test(r) && !/\.(xml|txt|json|ico|png|webmanifest)$/.test(r))
    .map((r) => (r === '/' ? '/' : `${r.replace(/\/$/, '')}/`)))].sort();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (!existsSync(MANIFEST)) { console.error(`${MANIFEST} not found: run next build first`); process.exit(1); }
  const routes = routesFromBuild();
  if (process.argv.includes('--check')) {
    const saved = JSON.parse(readFileSync(OUT, 'utf8'));
    if (JSON.stringify(saved) !== JSON.stringify(routes)) {
      const a = new Set(saved), b = new Set(routes);
      console.error(`served-routes.json is stale: +${routes.filter((r) => !a.has(r)).length} -${saved.filter((r) => !b.has(r)).length}. Run node growth/served-routes.mjs`);
      process.exit(1);
    }
    console.log(`ok: ${routes.length} served routes`);
  } else {
    writeFileSync(OUT, JSON.stringify(routes, null, 0).replace(/","/g, '",\n"') + '\n');
    console.log(`wrote ${routes.length} routes to ${OUT}`);
  }
}
