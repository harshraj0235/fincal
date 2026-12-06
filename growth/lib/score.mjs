// Transparent 0–100 opportunity scoring (see .claude/skills/moneycal-cto/references/opportunity-scoring.md).
// Unknown signals contribute 0 and are listed in `unknowns`; nothing is invented.
import { domainMatches, similarity } from './util.mjs';

export const WEIGHTS = { user_need: 25, source_quality: 20, gsc: 20, freshness: 15, differentiation: 10, product_fit: 10 };

const FINANCE_TERMS = /\b(tax|itr|tds|gst|emi|loan|sip|mutual fund|fd|rd|ppf|epf|nps|pension|gratuity|hra|salary|repo|rbi|sebi|interest|insurance|irdai|credit|upi|bank|ipo|capital gains|budget|scheme|subsidy|epfo|aadhaar|pan|kyc|inflation|gold|silver|dividend|advance tax|80c|80d|stamp duty)\b/i;

function clamp(v, max) {
  return Math.max(0, Math.min(max, Math.round(v)));
}

export function scoreOpportunity(c, { config, existingTitles = [], now = new Date() } = {}) {
  const unknowns = [];
  const parts = {};
  const official = config?.official_domains || [];

  // 1. User need: explicit value from audits, else finance relevance of the topic.
  parts.user_need = c.user_need != null ? clamp(c.user_need, 25) : FINANCE_TERMS.test(c.topic) ? 18 : 6;

  // 2. Source quality: official primary source > reputable secondary > none.
  const hosts = (c.source_hosts || []).filter(Boolean);
  if (c.kind === 'technical' || c.kind === 'tool' || c.kind === 'content-quality') parts.source_quality = 18; // evidence is the repo itself
  else if (hosts.some((h) => domainMatches(h, official))) parts.source_quality = 20;
  else if (hosts.length) parts.source_quality = 8;
  else { parts.source_quality = 0; unknowns.push('source_quality'); }

  // 3. GSC: only observed data scores.
  if (c.gsc) {
    const imp = c.gsc.impressions || 0;
    const pos = c.gsc.position || 100;
    parts.gsc = clamp(Math.log10(Math.max(imp, 1)) * 5 + (pos <= 20 ? (21 - pos) / 2 : 0), 20);
  } else { parts.gsc = 0; unknowns.push('gsc'); }

  // 4. Freshness / urgency.
  if (c.urgency != null) parts.freshness = clamp(c.urgency, 15);
  else if (c.published_at) {
    const ageDays = (now - new Date(c.published_at)) / 86400000;
    parts.freshness = clamp(15 - ageDays * 1.5, 15);
  } else { parts.freshness = 3; unknowns.push('freshness'); }

  // 5. Differentiation: penalise overlap with existing MoneyCal coverage.
  const maxSim = existingTitles.reduce((m, t) => Math.max(m, similarity(c.topic, t)), 0);
  parts.differentiation = clamp(10 - maxSim * 20, 10);

  // 6. Product fit.
  parts.product_fit = c.product_fit != null ? clamp(c.product_fit, 10) : FINANCE_TERMS.test(c.topic) ? 7 : 2;

  const score = Object.values(parts).reduce((s, v) => s + v, 0);
  const confidence = unknowns.length === 0 ? 'high' : unknowns.length <= 2 ? 'medium' : 'low';
  return { score, parts, unknowns, confidence, overlap: Number(maxSim.toFixed(2)) };
}

/** Recommended action given kind and overlap: prefer improving an existing URL over a near-duplicate. */
export function recommendAction(c, scored) {
  if (c.kind === 'technical') return 'propose-technical-fix';
  if (c.kind === 'tool') return 'propose-tool-review';
  if (c.kind === 'content-quality') return 'propose-content-review';
  if (c.gsc?.page) return 'update-existing-page';
  if (scored.overlap >= 0.5) return 'update-existing-page';
  return 'research-new-page';
}
