// Small savings scheme rates. One place for the /savings-schemes/ pages.
// The Ministry of Finance (Department of Economic Affairs) notifies these every quarter, around the last day of the
// previous quarter. Update QUARTER, NOTIFIED and every rate together, and only from the notification itself.
// Status: approved by the owner on 2026-12-08 (docs/growth/formula-review-queue.md, FR-11). The figures match the rates
// the calculators already use and news reports of the 30 Sep 2026 announcement (rates unchanged); the notification
// itself was not reachable from the build environment.

export const QUARTER = 'October–December 2026 (Q3 FY 2026-27)';
export const VALID_TO = '2026-12-31';
export const SOURCE = {
  name: 'Ministry of Finance, Department of Economic Affairs: small savings interest rates notification',
  url: 'https://dea.gov.in/',
  alt: { name: 'National Savings Institute: interest rates', url: 'https://www.nsiindia.gov.in/' },
};

export type SchemeId = 'sb' | 'td1' | 'td2' | 'td3' | 'td5' | 'rd' | 'scss' | 'mis' | 'nsc' | 'ppf' | 'kvp' | 'ssy';

export type SchemeRate = {
  id: SchemeId;
  name: string;
  /** % a year */
  rate: number;
  compounding: string;
  tenure: string;
  tax80c: boolean;
  interestTaxFree: boolean;
  calculator?: string;
};

export const SCHEMES: SchemeRate[] = [
  { id: 'sb', name: 'Post Office Savings Account', rate: 4.0, compounding: 'Paid yearly', tenure: 'No fixed term', tax80c: false, interestTaxFree: false, calculator: '/calculators/savings-account-calculator/' },
  { id: 'td1', name: '1-year Time Deposit', rate: 6.9, compounding: 'Compounded quarterly, paid yearly', tenure: '1 year', tax80c: false, interestTaxFree: false, calculator: '/calculators/fd-calculator/' },
  { id: 'td2', name: '2-year Time Deposit', rate: 7.0, compounding: 'Compounded quarterly, paid yearly', tenure: '2 years', tax80c: false, interestTaxFree: false, calculator: '/calculators/fd-calculator/' },
  { id: 'td3', name: '3-year Time Deposit', rate: 7.1, compounding: 'Compounded quarterly, paid yearly', tenure: '3 years', tax80c: false, interestTaxFree: false, calculator: '/calculators/fd-calculator/' },
  { id: 'td5', name: '5-year Time Deposit', rate: 7.5, compounding: 'Compounded quarterly, paid yearly', tenure: '5 years', tax80c: true, interestTaxFree: false, calculator: '/calculators/fd-calculator/' },
  { id: 'rd', name: '5-year Recurring Deposit', rate: 6.7, compounding: 'Compounded quarterly', tenure: '5 years', tax80c: false, interestTaxFree: false, calculator: '/calculators/rd-calculator/' },
  { id: 'scss', name: 'Senior Citizens Savings Scheme (SCSS)', rate: 8.2, compounding: 'Paid quarterly', tenure: '5 years', tax80c: true, interestTaxFree: false, calculator: '/calculators/scss-calculator/' },
  { id: 'mis', name: 'Monthly Income Scheme (POMIS)', rate: 7.4, compounding: 'Paid monthly', tenure: '5 years', tax80c: false, interestTaxFree: false, calculator: '/calculators/post-office-mis-calculator/' },
  { id: 'nsc', name: 'National Savings Certificate (NSC VIII)', rate: 7.7, compounding: 'Compounded yearly, paid at maturity', tenure: '5 years', tax80c: true, interestTaxFree: false, calculator: '/calculators/nsc-calculator/' },
  { id: 'ppf', name: 'Public Provident Fund (PPF)', rate: 7.1, compounding: 'Compounded yearly', tenure: '15 years', tax80c: true, interestTaxFree: true, calculator: '/calculators/ppf-calculator/' },
  { id: 'kvp', name: 'Kisan Vikas Patra (KVP)', rate: 7.5, compounding: 'Compounded yearly; doubles in 115 months', tenure: '115 months', tax80c: false, interestTaxFree: false, calculator: '/calculators/kvp-calculator/' },
  { id: 'ssy', name: 'Sukanya Samriddhi Yojana (SSY)', rate: 8.2, compounding: 'Compounded yearly', tenure: '21 years from opening', tax80c: true, interestTaxFree: true, calculator: '/calculators/sukanya-samriddhi-calculator/' },
];

/** KVP doubles the deposit in this many months at the current rate. */
export const KVP_MONTHS = 115;

export const rateOf = (id: SchemeId) => SCHEMES.find((s) => s.id === id)!.rate;
