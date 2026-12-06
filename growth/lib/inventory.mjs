// Index of existing MoneyCal pages (titles + paths) for overlap checks and internal-link suggestions.
import fs from 'node:fs';
import path from 'node:path';
import { REPO_ROOT, similarity } from './util.mjs';
import { toolInventory } from './repoAudit.mjs';

function read(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
}

export function contentIndex(root = REPO_ROOT) {
  const pages = [];
  const discover = read(path.join(root, 'src/data/discover/metadata.ts'));
  for (const m of discover.matchAll(/"slug":\s*"([^"]+)",\s*"title":\s*"((?:[^"\\]|\\.)*)"/g)) pages.push({ title: m[2], path: `/discover/${m[1]}/`, type: 'discover' });
  const registry = read(path.join(root, 'src/cms-content/contentRegistry.ts'));
  for (const m of registry.matchAll(/slug:\s*'([^']+)',\s*category:\s*'[^']*',\s*title:\s*(['"])((?:(?!\2)[^\\]|\\.)*)\2/g)) pages.push({ title: m[3], path: `/news/${m[1]}/`, type: 'news' });
  for (const t of toolInventory(root).rows) pages.push({ title: t.name, path: t.url.endsWith('/') ? t.url : `${t.url}/`, type: 'tool' });
  const guides = path.join(root, 'src/data/guides/published.json');
  if (fs.existsSync(guides)) for (const g of JSON.parse(fs.readFileSync(guides, 'utf8'))) pages.push({ title: g.title, path: `/guides/${g.slug}/`, type: 'guide' });
  return pages;
}

export function related(pages, text, { limit = 8, min = 0.08, types } = {}) {
  return pages
    .filter((p) => !types || types.includes(p.type))
    .map((p) => ({ ...p, sim: similarity(text, p.title) }))
    .filter((p) => p.sim >= min)
    .sort((a, b) => b.sim - a.sim)
    .slice(0, limit);
}
