import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildRedirects } from '../redirects.mjs';
import { buildPagesRedirects } from '../pages-redirects.mjs';

// Mirrors the pattern rules in src/data/redirects/manual-redirects.json (explicit list first, then patterns, first match wins).
function apply(explicit, path) {
  if (explicit.has(path)) return explicit.get(path);
  let m = path.match(/^\/hi\/news\/[^/]+\/([^/]+)\/$/) || path.match(/^\/news\/[^/]+\/([^/]+)\/$/);
  if (m) return `/news/${m[1]}/`;
  if (path === '/hi/') return '/';
  if (path.startsWith('/hi/')) return path.slice(3);
  return null;
}

test('compacted redirects send every legacy URL to the same page, in at most two hops', () => {
  const committed = JSON.parse(fs.readFileSync(new URL('../../src/data/redirects/legacy-redirects.json', import.meta.url)));
  const explicit = new Map(committed.map((r) => [r.source, r.destination]));
  const live = JSON.parse(fs.readFileSync(new URL('../../live-urls.json', import.meta.url))).map((u) => (u.endsWith('/') ? u : `${u}/`));
  const { redirects, unresolved } = buildRedirects();
  // Legacy URLs with no matching page (listed for owner review in docs/growth/unresolved-legacy-urls.md) stay 404.
  const skip = new Set(unresolved);
  const rawMap = new Map(buildRedirects({ raw: true }).redirects.map((r) => [r.source, r.destination]));
  const full = new Map();
  // Rebuild the uncompacted mapping: committed entries plus what the patterns imply.
  for (const p of live) {
    let cur = p;
    for (let hop = 0; hop < 2; hop++) {
      const next = apply(explicit, cur);
      if (!next || next === cur) break;
      cur = next;
    }
    full.set(p, cur);
  }
  assert.deepEqual(redirects, committed, 'legacy-redirects.json is stale: run node growth/redirects.mjs');
  for (const [src, dest] of full) {
    if (src === dest || skip.has(src) || skip.has(dest)) continue;
    assert.ok(!dest.startsWith('/hi/'), `${src} ends on a Hindi URL ${dest}`);
    // The final hop must not itself be redirected again.
    assert.equal(dest, rawMap.get(src) ?? src, `${src}: compacted rules give ${dest}, full mapping gives ${rawMap.get(src)}`);
    assert.equal(apply(explicit, dest) ?? dest, dest, `${src} needs more than two hops (${dest})`);
  }
});

test('public/_redirects fits Cloudflare Pages limits and is up to date', () => {
  const { text, exact, dynamic } = buildPagesRedirects();
  assert.ok(exact <= 2000, `${exact} static redirects; Cloudflare Pages allows 2,000`);
  assert.ok(dynamic <= 100, `${dynamic} dynamic redirects; Cloudflare Pages allows 100`);
  assert.equal(fs.readFileSync(new URL('../../public/_redirects', import.meta.url), 'utf8'), text, 'run node growth/pages-redirects.mjs');
});
