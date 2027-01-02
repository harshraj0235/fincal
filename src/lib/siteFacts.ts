// Single source for site-wide trust facts (Patch 04, 2 Jan 2027).
// Calculator count: 151 unique ids in src/data/calculatorData.ts on 2 Jan 2027,
// floored to the nearest ten. Recount before changing; never hardcode elsewhere.
export const CALCULATOR_COUNT = 151;
export const CALCULATOR_COUNT_LABEL = '150+';

// Rates re-verified 2 Jan 2027 against primary-source reporting:
// PPF 7.1% Jan-Mar 2027 (Finance Ministry small-savings notification 31 Dec 2026),
// RBI repo 6.00% (MPC resolution 4 Dec 2026), EPF 8.25% FY 2025-26 (EPFO CBT),
// GST slabs 5%/18%/40% (from 22 Sep 2025). Bump the date only after re-verifying.
export const RATES_CHECKED_LABEL = '2 Jan 2027';
export const RATES_LINE =
  'Rates checked 2 Jan 2027: PPF 7.1% (Jan–Mar 2027), EPF 8.25% (FY 2025-26), GST 5%/18%/40% (22 Sep 2025 se), RBI repo 6.00%.';
export const RATES_SOURCES = [
  { label: 'Finance Ministry small savings notification', url: 'https://dea.gov.in/' },
  { label: 'RBI monetary policy', url: 'https://www.rbi.org.in/' },
  { label: 'EPFO', url: 'https://www.epfindia.gov.in/' },
  { label: 'GST Council', url: 'https://gstcouncil.gov.in/' },
] as const;
