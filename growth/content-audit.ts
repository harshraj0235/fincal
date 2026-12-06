// Content audit for the blog: one row per post with word count, topic fit, near-duplicate titles,
// whether Google has it indexed, and a suggested action for the owner to approve.
// Writes docs/growth/content-audit.csv. Changes no content.
//
// Run (needs the app's dependencies, so from the repo root):
//   npx esbuild growth/content-audit.ts --bundle --platform=node --format=esm --alias:@=./src \
//     --outfile=/tmp/content-audit.mjs --log-level=error && node /tmp/content-audit.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { allBlogPosts } from '../src/data/allBlogData';

const live = new Set<string>(JSON.parse(readFileSync('live-urls.json', 'utf8')).map((u: string) => (u.endsWith('/') ? u : `${u}/`)));

// Words that mark a post as being about personal finance, tax, banking or markets in India.
// Hindi terms are matched as substrings: \b does not work on Devanagari.
const FINANCE_HI = /(टैक्स|कर |आयकर|जीएसटी|लोन|ऋण|ब्याज|निवेश|शेयर|म्यूचुअल|फंड|बैंक|बीमा|पेंशन|सैलरी|वेतन|आय|बजट|क्रेडिट|बचत|रिटायर|सोना|रुपये|रुपए|महंगाई|योजना|सब्सिडी|किस्त|प्रीमियम|लाभ|पैसे|पैसा|राशि|लाख|करोड़|किसान|सम्मान निधि|छात्रवृत्ति|स्कॉलरशिप|स्टार्टअप|बाजार|मार्केट|कीमत|दर|रिटर्न|वित्त)/g;
const FINANCE = /\b(tax|itr|gst|tds|emi|loan|interest|sip|mutual|fund|invest|stock|share|ipo|nifty|sensex|bank|rbi|sebi|fd|ppf|nps|epf|pension|insurance|premium|salary|ctc|income|budget|credit|cibil|debt|saving|savings|retire|retirement|gold|rupee|inflation|wealth|portfolio|dividend|scheme|subsidy|finance|financial|money|price|rate|return|returns|crore|lakh|₹)\b/gi;

type Row = { url: string; indexed: string; words: number; finance_per_100: string; stale_year: string; duplicate_of: string; title: string; action: string; reason: string };

const textOf = (p: any) =>
  [p.title, p.excerpt, ...(p.content || []).flatMap((b: any) => [b.content || '', ...(b.items || [])])].join(' ').replace(/<[^>]+>/g, ' ');
const tokens = (t: string) => new Set(t.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !/^20\d\d$/.test(w)));

const posts = allBlogPosts.filter((p: any) => p?.slug);
const seen = new Map<string, any>();
const unique = posts.filter((p: any) => (seen.has(p.slug) ? false : (seen.set(p.slug, p), true)));
const info = unique.map((p: any) => {
  const text = textOf(p);
  const words = text.split(/\s+/).filter(Boolean).length;
  const fin = (text.match(FINANCE) || []).length + (text.match(FINANCE_HI) || []).length;
  return { p, words, per100: words ? (fin / words) * 100 : 0, titleTokens: tokens(p.title || ''), url: `/blog/${p.slug}/` };
});

// Near-duplicate titles: 80%+ of title words shared (years ignored). The longer post is the one to keep.
const dupOf = new Map<string, string>();
for (let i = 0; i < info.length; i++) {
  for (let j = i + 1; j < info.length; j++) {
    const a = info[i].titleTokens, b = info[j].titleTokens;
    if (a.size < 3 || b.size < 3) continue;
    let both = 0;
    for (const t of a) if (b.has(t)) both++;
    if (both / (a.size + b.size - both) < 0.8) continue;
    const [keep, drop] = info[i].words >= info[j].words ? [info[i], info[j]] : [info[j], info[i]];
    if (!dupOf.has(drop.url)) dupOf.set(drop.url, keep.url);
  }
}

const rows: Row[] = info.map(({ p, words, per100, url }) => {
  const indexed = live.has(url);
  const stale = /\b(20(1\d|2[0-4]))\b/.exec(p.title || '')?.[1] || '';
  const dup = dupOf.get(url) || '';
  let action = 'keep';
  let reason = '';
  if (per100 < 1.5) { action = 'review: off-topic'; reason = 'few finance terms; check it fits a finance site'; }
  else if (dup) { action = 'merge'; reason = `near-duplicate title; merge into ${dup} and 301`; }
  else if (words < 300) { action = indexed ? 'improve' : 'noindex or improve'; reason = `${words} words`; }
  else if (stale) { action = 'update'; reason = `title says ${stale}; check rules and figures are current`; }
  return { url, indexed: indexed ? 'yes' : 'no', words, finance_per_100: per100.toFixed(1), stale_year: stale, duplicate_of: dup, title: (p.title || '').replace(/\s+/g, ' '), action, reason };
});

const esc = (v: unknown) => { const s = String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const header = Object.keys(rows[0]) as (keyof Row)[];
writeFileSync('docs/growth/content-audit.csv', [header.join(','), ...rows.map((r) => header.map((h) => esc(r[h])).join(','))].join('\n') + '\n');
const count = (a: string) => rows.filter((r) => r.action === a).length;
console.log(JSON.stringify({ posts: rows.length, duplicateSlugsDropped: posts.length - unique.length, indexed: rows.filter((r) => r.indexed === 'yes').length,
  keep: count('keep'), merge: count('merge'), update: count('update'), improve: count('improve'), noindexOrImprove: count('noindex or improve'), offTopic: count('review: off-topic') }));
