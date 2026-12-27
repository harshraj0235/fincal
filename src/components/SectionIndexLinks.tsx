import fs from 'fs';
import path from 'path';
import Link from 'next/link';

// Server-rendered index of every sub-page in a section. Hub client components
// only link a curated subset, which left 334 sitemap URLs orphaned (no internal
// link) — a direct cause of "Discovered/Crawled - currently not indexed".
// Scanning the app router keeps this complete automatically; redirect sources
// are excluded so we never link a URL that 301s.
function sectionRoutes(section: string): string[] {
  const redirectSources = new Set<string>();
  try {
    for (const line of fs.readFileSync(path.join(process.cwd(), 'public/_redirects'), 'utf8').split('\n')) {
      const src = line.trim().split(/\s+/)[0];
      if (src && !src.startsWith('#') && !src.endsWith('*')) redirectSources.add(src.endsWith('/') ? src : `${src}/`);
    }
  } catch { /* link everything found */ }
  const out: string[] = [];
  const walk = (dir: string, prefix: string) => {
    let entries: fs.Dirent[] = [];
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      if (e.isDirectory()) {
        if (/^\[|^\(|placeholder|programmatic|dispatcher/.test(e.name)) continue;
        walk(path.join(dir, e.name), `${prefix}/${e.name}`);
      } else if (e.name === 'page.tsx' && prefix !== `/${section}`) {
        const url = `${prefix}/`;
        if (!redirectSources.has(url)) out.push(url);
      }
    }
  };
  walk(path.join(process.cwd(), 'src/app', section), `/${section}`);
  return out.sort();
}

const label = (url: string) =>
  url.split('/').filter(Boolean).pop()!.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export default function SectionIndexLinks({ section, title }: { section: string; title: string }) {
  const routes = sectionRoutes(section);
  if (!routes.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <h2 className="text-2xl font-extrabold text-slate-900">{title} ({routes.length})</h2>
      <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {routes.map((url) => (
          <li key={url}>
            <Link href={url} className="text-sm text-blue-700 hover:underline">{label(url)}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
