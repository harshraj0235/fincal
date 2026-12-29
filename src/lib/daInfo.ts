// Dearness Allowance (DA) facts for central government employees.
// Single source for /da-tracker/ and /mera-moneycal/ so the two pages
// can never disagree. Update here when a new DoE order lands.

/** Current DA rate (% of basic pay). */
export const CURRENT_DA_PERCENT = 63;
/** Date the current rate took effect. */
export const CURRENT_DA_EFFECTIVE = '1 July 2026';
/** Official order behind the current rate. */
export const CURRENT_DA_SOURCE =
  'Department of Expenditure (DoE), Ministry of Finance ka Office Memorandum, 29 October 2026';

/**
 * Expected next DA — an ESTIMATE from AICPI-IW trend, NOT an announcement.
 * Always label it as anumaan wherever shown.
 */
export const ESTIMATE_DA_PERCENT = 68;
export const ESTIMATE_DA_FROM = 'January 2027 (anumaan)';

/** 7th CPC pay levels with entry basic pay (₹/month). */
export const PAY_LEVELS: { level: string; entryBasic: number }[] = [
  { level: 'Level 1', entryBasic: 18000 },
  { level: 'Level 2', entryBasic: 19900 },
  { level: 'Level 3', entryBasic: 21700 },
  { level: 'Level 4', entryBasic: 25500 },
  { level: 'Level 5', entryBasic: 29200 },
  { level: 'Level 6', entryBasic: 35400 },
  { level: 'Level 7', entryBasic: 44900 },
  { level: 'Level 8', entryBasic: 47600 },
  { level: 'Level 9', entryBasic: 53100 },
  { level: 'Level 10', entryBasic: 56100 },
  { level: 'Level 11', entryBasic: 67700 },
  { level: 'Level 12', entryBasic: 78800 },
  { level: 'Level 13', entryBasic: 123100 },
  { level: 'Level 13A', entryBasic: 131100 },
  { level: 'Level 14', entryBasic: 144200 },
  { level: 'Level 15', entryBasic: 182100 },
  { level: 'Level 16', entryBasic: 205400 },
  { level: 'Level 17', entryBasic: 225000 },
  { level: 'Level 18', entryBasic: 250000 },
];

/** DA rate history under 7th CPC (effective date → rate). */
export const DA_HISTORY: { effective: string; percent: number; note?: string }[] = [
  { effective: '1 January 2020', percent: 17 },
  { effective: '1 July 2021', percent: 28, note: 'COVID kaal ke baad teen kist ek saath mili' },
  { effective: '1 January 2022', percent: 31 },
  { effective: '1 July 2022', percent: 34 },
  { effective: '1 January 2023', percent: 38 },
  { effective: '1 July 2023', percent: 42 },
  { effective: '1 January 2024', percent: 50, note: 'DA 50% par HRA dar bhi badhi (30/20/10%)' },
  { effective: '1 July 2024', percent: 53 },
  { effective: '1 January 2025', percent: 55 },
  { effective: '1 July 2025', percent: 58 },
  { effective: '1 January 2026', percent: 60 },
  { effective: '1 July 2026', percent: 63, note: 'Abhi yahi dar chal rahi hai' },
];

export function daAmount(basicPay: number, percent: number = CURRENT_DA_PERCENT): number {
  return Math.round((basicPay * percent) / 100);
}

export function inr(n: number): string {
  return '₹' + n.toLocaleString('en-IN');
}
