// Shared helpers for the MoneyCal growth engine. No third-party dependencies.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const GROWTH_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const REPO_ROOT = path.resolve(GROWTH_DIR, '..');

export function repoPath(...parts) {
  return path.join(REPO_ROOT, ...parts);
}

export function readJSON(file, fallback = undefined) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    if (fallback !== undefined && (err.code === 'ENOENT')) return fallback;
    throw err;
  }
}

export function writeJSON(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(tmp, file);
}

export function loadConfig(file = path.join(GROWTH_DIR, 'config.json')) {
  return readJSON(file);
}

export function stableId(...parts) {
  const norm = parts.map((p) => String(p ?? '').trim().toLowerCase().replace(/\s+/g, ' ')).join('|');
  return crypto.createHash('sha256').update(norm).digest('hex').slice(0, 16);
}

export function slugify(text, max = 80) {
  return String(text)
    .normalize('NFKD')
    .replace(/[^\x00-\x7F]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, max)
    .replace(/-+$/g, '');
}

/** Indian financial year that contains `date`, e.g. { start: 2026, label: 'FY 2026-27' }. */
export function indianFinancialYear(date = new Date()) {
  const y = date.getUTCFullYear();
  const start = date.getUTCMonth() >= 3 ? y : y - 1; // FY starts 1 April
  const end2 = String((start + 1) % 100).padStart(2, '0');
  return { start, label: `FY ${start}-${end2}`, assessmentYear: `AY ${start + 1}-${String((start + 2) % 100).padStart(2, '0')}` };
}

const SECRET_KEYS = ['ANTHROPIC_API_KEY', 'GOOGLE_OAUTH_CLIENT_SECRET', 'GOOGLE_OAUTH_REFRESH_TOKEN', 'GOOGLE_OAUTH_CLIENT_ID', 'GITHUB_TOKEN'];

/** Remove any configured secret values from a string before it is logged or written. */
export function redact(text) {
  let out = String(text);
  for (const key of SECRET_KEYS) {
    const val = process.env[key];
    if (val && val.length >= 8) out = out.split(val).join(`[redacted:${key}]`);
  }
  return out.replace(/(sk-ant-[A-Za-z0-9_-]{6})[A-Za-z0-9_-]+/g, '$1…[redacted]').replace(/(ya29\.)[A-Za-z0-9._-]+/g, '$1[redacted]');
}

export function createLogger(prefix = 'growth') {
  const lines = [];
  const log = (level, msg) => {
    const line = `[${new Date().toISOString()}] ${prefix} ${level}: ${redact(msg)}`;
    lines.push(line);
    (level === 'ERROR' ? console.error : console.log)(line);
  };
  return {
    info: (m) => log('INFO', m),
    warn: (m) => log('WARN', m),
    error: (m) => log('ERROR', m),
    lines,
  };
}

/**
 * Filesystem lock so two cycles never overlap on the same checkout.
 * A lock older than `staleMs` is treated as abandoned (crashed run) and replaced.
 */
export function acquireLock(lockFile, { staleMs = 90 * 60 * 1000, now = Date.now() } = {}) {
  fs.mkdirSync(path.dirname(lockFile), { recursive: true });
  try {
    const fd = fs.openSync(lockFile, 'wx');
    fs.writeSync(fd, JSON.stringify({ pid: process.pid, at: now }));
    fs.closeSync(fd);
    return { acquired: true, release: () => fs.rmSync(lockFile, { force: true }) };
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
    let info = {};
    try { info = JSON.parse(fs.readFileSync(lockFile, 'utf8')); } catch { /* corrupt lock */ }
    if (!info.at || now - info.at > staleMs) {
      fs.rmSync(lockFile, { force: true });
      return acquireLock(lockFile, { staleMs, now });
    }
    return { acquired: false, holder: info, release: () => {} };
  }
}

export async function fetchWithTimeout(url, { timeoutMs = 20000, retries = 2, ...opts } = {}) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        ...opts,
        signal: ctrl.signal,
        headers: { 'user-agent': 'MoneyCalGrowthEngine/0.1 (+https://moneycal.in)', ...(opts.headers || {}) },
      });
      if (res.status >= 500 || res.status === 429) throw new Error(`HTTP ${res.status} for ${url}`);
      return res;
    } catch (err) {
      lastErr = err;
      if (attempt < retries) await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr;
}

export function hostOf(url) {
  try { return new URL(url).hostname.toLowerCase().replace(/^www\./, ''); } catch { return ''; }
}

export function domainMatches(host, domains) {
  return domains.some((d) => host === d || host.endsWith(`.${d}`));
}

/** Word-set Jaccard similarity used for overlap / cannibalisation checks. */
const STOP = new Set('the a an and or of to in for on with is are be by at from as how what why when your you its it this that 2024 2025 2026 2027 india indian guide explained new latest today'.split(' '));
export function tokens(text) {
  return new Set(String(text).toLowerCase().replace(/[^a-z0-9ऀ-ॿ ]+/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));
}
export function similarity(a, b) {
  const A = tokens(a), B = tokens(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const w of A) if (B.has(w)) inter++;
  return inter / (A.size + B.size - inter);
}
