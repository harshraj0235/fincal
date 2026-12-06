import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = new URL('../../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const pageExists = (route) => fs.existsSync(new URL(`src/app${route.replace(/\/$/, '')}/page.tsx`, root));

// Expand ":slug(a|b)" rules back into the exact URLs they cover.
function expand(rules) {
  return rules.flatMap((r) => {
    const m = r.source.match(/^(.*)\/:slug\(([^)]+)\)$/);
    if (!m) return [{ source: `${r.source}/`, destination: r.destination }];
    return m[2].split('|').map((slug) => ({ source: `${m[1]}/${slug}/`, destination: r.destination.replace(':slug', slug) }));
  });
}

test('duplicate-tool redirects are current, point at real pages and never move an indexed URL', () => {
  const committed = read('src/data/redirects/duplicate-redirects.json');
  execFileSync(process.execPath, [new URL('growth/duplicates.mjs', root).pathname], { stdio: 'ignore' });
  assert.equal(read('src/data/redirects/duplicate-redirects.json'), committed, 'duplicate-redirects.json is stale: run node growth/duplicates.mjs');

  const live = new Set(JSON.parse(read('live-urls.json')).map((u) => (u.endsWith('/') ? u : `${u}/`)));
  const legacySources = new Set(JSON.parse(read('src/data/redirects/legacy-redirects.json')).map((r) => (r.source.endsWith('/') ? r.source : `${r.source}/`)));
  for (const { source, destination } of expand(JSON.parse(committed))) {
    assert.ok(!live.has(source), `${source} is indexed; moving it needs owner review`);
    assert.ok(pageExists(destination), `${source} -> ${destination}, which is not a page`);
    assert.ok(!legacySources.has(destination), `${destination} is itself redirected`);
  }
});
