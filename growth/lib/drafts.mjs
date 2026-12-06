// Draft files: content/drafts/<slug>.md with a JSON front-matter block, readable in PR review.
//
//   ---
//   { "slug": "...", "title": "...", "approval": { "approved": false, "approved_by": null }, ... }
//   ---
//   Markdown body…
import fs from 'node:fs';
import path from 'node:path';
import { repoPath } from './util.mjs';

export const DRAFTS_DIR = repoPath('content', 'drafts');

export function serializeDraft(meta, body) {
  return `---\n${JSON.stringify(meta, null, 2)}\n---\n\n${body.trim()}\n`;
}

export function parseDraft(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error('Draft is missing the JSON front-matter block');
  return { meta: JSON.parse(m[1]), body: m[2].trim() };
}

export function listDrafts(dir = DRAFTS_DIR) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'README.md').map((f) => {
    const file = path.join(dir, f);
    return { file, ...parseDraft(fs.readFileSync(file, 'utf8')) };
  });
}

export function writeDraft(meta, body, dir = DRAFTS_DIR) {
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${meta.slug}.md`);
  fs.writeFileSync(file, serializeDraft(meta, body));
  return file;
}
