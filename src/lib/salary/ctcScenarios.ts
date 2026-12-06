// "₹X lakh CTC in-hand salary" pages. Every figure comes from computeCtc (the CTC calculator's own math).
// Tests: growth/test/salary-ctc.test.mjs
import { computeCtc } from './ctc.ts';
import { DEFAULT_TAX_YEAR } from '../tax/incomeTax.ts';

/** Annual CTCs covered, in lakh. Capped at 20 pages. */
export const CTC_LAKHS = [3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20, 25, 30, 40, 50];

/** The CTC calculator's defaults, except variable pay, which is 0 so the monthly figures are exact. */
export const CTC_ASSUMPTIONS = { basicPercent: 50, includeEmployerPf: true, includeGratuity: true, professionalTax: 200, variablePay: 0 } as const;

export const ctcSlug = (lakh: number) => `${String(lakh).replace('.', '-')}-lakh-ctc-in-hand-salary`;
export const lakhFromCtcSlug = (slug: string) => {
  const m = /^(\d+)(?:-(\d+))?-lakh-ctc-in-hand-salary$/.exec(slug);
  if (!m) return undefined;
  const lakh = Number(m[2] ? `${m[1]}.${m[2]}` : m[1]);
  return CTC_LAKHS.includes(lakh) ? lakh : undefined;
};

export function buildCtcScenario(lakh: number) {
  const annualCtc = Math.round(lakh * 100000);
  const base = { annualCtc, ...CTC_ASSUMPTIONS };
  const newRegime = computeCtc({ ...base, tdsMode: 'new' });
  const oldRegime = computeCtc({ ...base, tdsMode: 'old' });
  return {
    lakh,
    annualCtc,
    slug: ctcSlug(lakh),
    year: DEFAULT_TAX_YEAR,
    newRegime,
    oldRegime,
    /** Monthly in-hand under the new regime as a share of monthly CTC. */
    inHandShare: newRegime.annualInHand / annualCtc,
  };
}

export const allCtcScenarios = () => CTC_LAKHS.map(buildCtcScenario);
