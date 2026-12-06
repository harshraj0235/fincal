// Discovery from official / reputable RSS & Atom feeds. Tolerant regex parser (no dependencies).
import { fetchWithTimeout, hostOf } from './util.mjs';

const decode = (s) => String(s ?? '')
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
  .replace(/\s+/g, ' ')
  .trim();

function tag(block, name) {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? decode(m[1]) : '';
}

export function parseFeed(xml) {
  const items = [];
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  for (const b of blocks) {
    let link = tag(b, 'link');
    if (!link) {
      const href = b.match(/<link[^>]*href=["']([^"']+)["']/i);
      link = href ? href[1] : '';
    }
    const title = tag(b, 'title');
    if (!title) continue;
    const dateRaw = tag(b, 'pubDate') || tag(b, 'updated') || tag(b, 'published') || tag(b, 'dc:date');
    const date = dateRaw && !Number.isNaN(Date.parse(dateRaw)) ? new Date(dateRaw).toISOString() : null;
    items.push({ title, link: link.trim(), published_at: date, summary: tag(b, 'description') || tag(b, 'summary') });
  }
  return items;
}

/**
 * Fetch every configured feed. A failing feed is recorded and skipped; it never fails the run.
 * Returns { items, errors }.
 */
export async function fetchFeeds(sources, { maxAgeDays = 10, now = new Date(), log } = {}) {
  const items = [];
  const errors = [];
  for (const src of sources) {
    try {
      const res = await fetchWithTimeout(src.url, { timeoutMs: 20000, retries: 1 });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const parsed = parseFeed(await res.text());
      const fresh = parsed.filter((it) => !it.published_at || (now - new Date(it.published_at)) / 86400000 <= maxAgeDays);
      for (const it of fresh) items.push({ ...it, source_name: src.name, source_tier: src.tier, source_host: hostOf(it.link || src.url) });
      log?.info(`feed ${src.name}: ${parsed.length} items, ${fresh.length} fresh`);
    } catch (err) {
      errors.push({ source: src.name, url: src.url, error: String(err.message || err) });
      log?.warn(`feed ${src.name} failed: ${err.message || err}`);
    }
  }
  return { items, errors };
}
