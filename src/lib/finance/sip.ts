// SIP, step-up SIP and lump-sum growth. Same conventions as the site's calculators:
//  - SIP (src/calculators/SipCalculator.tsx): monthly rate = annual / 12, instalment at the start of each month,
//    FV = P × ((1 + i)^n − 1) × (1 + i) / i.
//  - Step-up SIP (src/calculators/StepUpSipCalculator.tsx): same, with the instalment raised once a year.
//  - Lump sum (src/app/tools/lumpsum-calculator): compounded yearly, FV = P × (1 + r)^years.
// Returns are assumptions, not guarantees. Tests: growth/test/sip.test.mjs

export function sipValue(monthly: number, annualReturnPct: number, months: number): number {
  const i = annualReturnPct / 12 / 100;
  if (i === 0) return monthly * months;
  return (monthly * (Math.pow(1 + i, months) - 1) * (1 + i)) / i;
}

export function stepUpSipValue(monthly: number, annualReturnPct: number, years: number, stepUpPct: number) {
  const i = annualReturnPct / 12 / 100;
  let value = 0;
  let invested = 0;
  let sip = monthly;
  for (let y = 1; y <= years; y++) {
    for (let m = 1; m <= 12; m++) {
      invested += sip;
      value = (value + sip) * (1 + i);
    }
    sip *= 1 + stepUpPct / 100;
  }
  return { value, invested };
}

export function lumpsumValue(principal: number, annualReturnPct: number, years: number): number {
  return principal * Math.pow(1 + annualReturnPct / 100, years);
}

/** Today's money equivalent of a future amount. */
export const realValue = (future: number, inflationPct: number, years: number) => future / Math.pow(1 + inflationPct / 100, years);

/** Months of SIP needed to reach a target, or null if not reached within maxMonths. */
export function monthsToTarget(monthly: number, annualReturnPct: number, target: number, maxMonths = 600): number | null {
  for (let n = 1; n <= maxMonths; n++) if (sipValue(monthly, annualReturnPct, n) >= target) return n;
  return null;
}
