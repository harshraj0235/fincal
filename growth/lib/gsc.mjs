// Google Search Console (read-only). OAuth 2.0 refresh-token flow over plain HTTPS.
// Scope required: https://www.googleapis.com/auth/webmasters.readonly
import { fetchWithTimeout } from './util.mjs';

export function gscConfigured(env = process.env) {
  return Boolean(env.GOOGLE_OAUTH_CLIENT_ID && env.GOOGLE_OAUTH_CLIENT_SECRET && env.GOOGLE_OAUTH_REFRESH_TOKEN && env.GSC_PROPERTY);
}

export async function getAccessToken(env = process.env) {
  const body = new URLSearchParams({
    client_id: env.GOOGLE_OAUTH_CLIENT_ID,
    client_secret: env.GOOGLE_OAUTH_CLIENT_SECRET,
    refresh_token: env.GOOGLE_OAUTH_REFRESH_TOKEN,
    grant_type: 'refresh_token',
  });
  const res = await fetchWithTimeout('https://oauth2.googleapis.com/token', { method: 'POST', body, headers: { 'content-type': 'application/x-www-form-urlencoded' }, retries: 1 });
  const json = await res.json();
  if (!res.ok || !json.access_token) throw new Error(`OAuth token refresh failed: ${json.error || res.status} ${json.error_description || ''}`.trim());
  return json.access_token;
}

async function gscFetch(token, pathPart, init = {}) {
  const res = await fetchWithTimeout(`https://www.googleapis.com/webmasters/v3/${pathPart}`, {
    ...init,
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json', ...(init.headers || {}) },
    retries: 2,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`GSC ${pathPart} -> HTTP ${res.status}: ${json.error?.message || ''}`);
  return json;
}

export async function listSites(token) {
  return (await gscFetch(token, 'sites')).siteEntry || [];
}

const isoDay = (d) => d.toISOString().slice(0, 10);

/** Search Analytics rows. GSC data lags ~2-3 days, so the window ends 3 days ago. */
export async function querySearchAnalytics(token, property, { days = 28, dimensions = ['query', 'page'], rowLimit = 5000, endOffsetDays = 3, now = new Date() } = {}) {
  const end = new Date(now.getTime() - endOffsetDays * 86400000);
  const start = new Date(end.getTime() - (days - 1) * 86400000);
  const body = { startDate: isoDay(start), endDate: isoDay(end), dimensions, rowLimit, dimensionFilterGroups: [{ filters: [{ dimension: 'country', operator: 'equals', expression: 'ind' }] }] };
  const json = await gscFetch(token, `sites/${encodeURIComponent(property)}/searchAnalytics/query`, { method: 'POST', body: JSON.stringify(body) });
  return { startDate: body.startDate, endDate: body.endDate, rows: (json.rows || []).map((r) => ({ keys: r.keys, clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position })) };
}

/**
 * Turn query×page rows into opportunity candidates using observed data only:
 *  - "striking distance": position 4–20 with meaningful impressions
 *  - "low CTR": top-5 position but CTR far below what the position usually earns
 */
export function gscOpportunities(rows, { minImpressions = 100 } = {}) {
  const out = [];
  for (const r of rows) {
    const [query, page] = r.keys;
    if (r.impressions < minImpressions) continue;
    if (r.position >= 4 && r.position <= 20) {
      out.push({ signal: 'striking_distance', query, page, ...pick(r) });
    } else if (r.position < 4 && r.ctr < 0.02) {
      out.push({ signal: 'low_ctr', query, page, ...pick(r) });
    }
  }
  return out.sort((a, b) => b.impressions - a.impressions);
}

const pick = (r) => ({ clicks: r.clicks, impressions: r.impressions, ctr: Number(r.ctr.toFixed(4)), position: Number(r.position.toFixed(1)) });
