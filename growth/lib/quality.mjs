// Deterministic quality gate for drafts. A draft can be published only if every check passes
// AND a named editor from config.editors has approved it (see publish.mjs).
import { domainMatches, hostOf, similarity } from './util.mjs';

export const BANNED_PHRASES = [
  /guaranteed returns?/i, /100% (approval|guaranteed|safe)/i, /risk[- ]free returns?/i, /\bmultibagger\b/i, /\bsure[- ]shot\b/i,
  /\bshocking\b/i, /you won'?t believe/i, /no one is telling you/i, /\bdouble your money\b/i, /best stocks? to buy (now|today)/i,
  /\bwill (definitely|surely) (rise|fall|go up|go down)\b/i,
];
const CREDENTIAL_CLAIM = /(As a (Certified Financial Planner|CFP|chartered accountant|CA|SEBI[- ]registered))|(I am a (Certified Financial Planner|CFP|chartered accountant|SEBI[- ]registered))/i;
const DISCLAIMER = /(general information|not (investment|tax|legal|financial) advice|consult (a|your) (qualified|registered|SEBI|tax|financial))/i;
const MONEY_OR_PCT = /(₹\s?[\d,]+(?:\.\d+)?(?:\s?(?:lakh|crore|L|Cr))?|\b\d+(?:\.\d+)?\s?%)/g;

const norm = (s) => String(s).replace(/[\s,]/g, '').replace(/rs\.?/i, '₹').toLowerCase();

export function wordCount(md) {
  return md.replace(/[#>*_`\[\]\(\)|-]/g, ' ').split(/\s+/).filter(Boolean).length;
}

export function runQualityGate({ meta, body }, { config, existingTitles = [], routeExists = () => true, now = new Date() } = {}) {
  const checks = [];
  const add = (id, ok, detail = '') => checks.push({ id, ok: Boolean(ok), detail });
  const q = config?.quality || {};
  const official = config?.official_domains || [];

  add('slug', /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.slug || '') && (meta.slug || '').length <= 90, meta.slug);
  add('title-length', meta.title && meta.title.length >= 20 && meta.title.length <= 70, `${meta.title?.length ?? 0} chars`);
  add('meta-description', meta.meta_description && meta.meta_description.length >= 70 && meta.meta_description.length <= 160, `${meta.meta_description?.length ?? 0} chars`);
  add('direct-answer', typeof meta.summary_answer === 'string' && meta.summary_answer.length >= 40, 'summary_answer answers the user question up front');

  const words = wordCount(body);
  const minWords = meta.kind === 'news-explainer' ? (q.min_words_news ?? 450) : (q.min_words ?? 700);
  add('length', words >= minWords && words <= (q.max_words ?? 3500), `${words} words (min ${minWords})`);
  add('structure', (body.match(/^##\s+/gm) || []).length >= 2, 'at least two H2 sections');

  const sources = Array.isArray(meta.sources) ? meta.sources : [];
  const httpsOk = sources.every((s) => /^https:\/\//.test(s.url || ''));
  add('sources-count', sources.length >= (q.min_sources ?? 2), `${sources.length} sources`);
  add('sources-https', sources.length > 0 && httpsOk, 'every source is an https URL');
  add('sources-official', sources.some((s) => domainMatches(hostOf(s.url), official)), 'at least one primary/official source');
  add('sources-dated', sources.every((s) => s.retrieved_at && s.publisher), 'publisher + retrieval date recorded for every source');

  const ledger = Array.isArray(meta.fact_ledger) ? meta.fact_ledger : [];
  const sourceUrls = new Set(sources.map((s) => s.url));
  const ledgerTraceable = ledger.every((f) => (f.source_url && sourceUrls.has(f.source_url)) || (f.derivation && f.derivation.length > 10));
  add('fact-ledger', ledger.length >= (q.min_ledger_entries ?? 3) && ledgerTraceable, `${ledger.length} entries; each traced to a listed source or an explicit derivation`);

  // Every ₹ amount / percentage in the body must appear in the fact ledger (sourced or derived).
  const figures = [...new Set((body.match(MONEY_OR_PCT) || []).map(norm))];
  const ledgerText = norm(ledger.map((f) => `${f.value ?? ''} ${f.claim ?? ''}`).join(' '));
  const untraced = figures.filter((f) => !ledgerText.includes(f));
  const coverage = figures.length ? 1 - untraced.length / figures.length : 1;
  add('figures-traced', coverage >= (q.min_figure_coverage ?? 0.9), untraced.length ? `untraced figures: ${untraced.slice(0, 8).join(', ')}` : `${figures.length} figures traced`);

  const asOf = meta.as_of ? new Date(meta.as_of) : null;
  add('as-of-date', asOf && !Number.isNaN(asOf.getTime()) && asOf <= now, meta.as_of || 'missing');

  const banned = BANNED_PHRASES.filter((re) => re.test(body) || re.test(meta.title || ''));
  add('no-hype-or-guarantees', banned.length === 0, banned.map(String).join(' '));
  add('no-credential-claims', !CREDENTIAL_CLAIM.test(body), 'no unverifiable first-person professional claims');
  add('disclaimer', DISCLAIMER.test(body), 'general-information disclaimer present');

  const internal = [...body.matchAll(/\]\((\/[^)\s#?]*)/g)].map((m) => m[1]);
  const broken = internal.filter((u) => !routeExists(u));
  add('internal-links', internal.length >= 1 && broken.length === 0, broken.length ? `broken: ${broken.join(', ')}` : `${internal.length} internal links`);

  const maxSim = existingTitles.reduce((m, t) => Math.max(m, similarity(meta.title || '', t)), 0);
  add('not-duplicate', meta.kind === 'update' || maxSim < (q.max_title_similarity ?? 0.6), `max title similarity ${maxSim.toFixed(2)}`);

  add('fact-check-review', meta.review?.verdict === 'pass', meta.review ? `AI fact-check: ${meta.review.verdict}${meta.review.issues?.length ? ` (${meta.review.issues.length} issues)` : ''}` : 'no fact-check review recorded');

  return { passed: checks.every((c) => c.ok), checks, checked_at: now.toISOString() };
}

/** Publishing requires a passed gate plus approval by a real, configured editor. */
export function canPublish(draft, gate, config) {
  const editors = config?.editors || [];
  const a = draft.meta.approval || {};
  const reasons = [];
  if (!gate.passed) reasons.push('quality gate failed: ' + gate.checks.filter((c) => !c.ok).map((c) => c.id).join(', '));
  if (!a.approved) reasons.push('approval.approved is not true');
  if (!a.approved_by || !editors.includes(a.approved_by)) reasons.push(`approval.approved_by must be one of config.editors (${editors.join(', ') || 'none configured'})`);
  const auto = config?.publishing?.auto_publish_without_review;
  if (!a.approved && auto?.enabled && (auto.allowed_kinds || []).includes(draft.meta.kind) && gate.passed) {
    return { ok: true, reasons: [], via: 'allowlist' };
  }
  return { ok: reasons.length === 0, reasons, via: 'editor-approval' };
}
