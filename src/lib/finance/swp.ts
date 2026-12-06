// Systematic Withdrawal Plan (SWP) projection. Deterministic month-by-month simulation.
// Convention (same as the site's SIP calculator): monthly rate = annual rate / 12, growth applied first,
// then the withdrawal at the end of each month. Returns are an assumption, not a guarantee.
// Tests: growth/test/swp.test.mjs. Plain TypeScript so Node can run the tests with type stripping.

export interface SwpInput {
  corpus: number;
  monthlyWithdrawal: number;
  annualReturnPct: number;
  years: number;
  /** Increase the withdrawal by this % once a year (e.g. to keep pace with inflation). */
  annualStepUpPct?: number;
}

export interface SwpYear { year: number; withdrawn: number; growth: number; closingBalance: number }

export interface SwpResult {
  totalWithdrawn: number;
  totalGrowth: number;
  finalBalance: number;
  /** Months before the corpus ran out, or null if it lasted the whole period. */
  depletedAfterMonths: number | null;
  yearly: SwpYear[];
}

export function projectSwp(input: SwpInput): SwpResult {
  const r = Math.max(0, input.annualReturnPct) / 12 / 100;
  const months = Math.max(0, Math.round(input.years * 12));
  const step = Math.max(0, input.annualStepUpPct ?? 0) / 100;
  let balance = Math.max(0, input.corpus);
  let withdrawal = Math.max(0, input.monthlyWithdrawal);
  let totalWithdrawn = 0;
  let totalGrowth = 0;
  let depletedAfterMonths: number | null = null;
  const yearly: SwpYear[] = [];
  let yWithdrawn = 0;
  let yGrowth = 0;

  for (let m = 1; m <= months; m++) {
    const growth = balance * r;
    balance += growth;
    const take = Math.min(withdrawal, balance);
    balance -= take;
    totalWithdrawn += take;
    totalGrowth += growth;
    yWithdrawn += take;
    yGrowth += growth;
    if (depletedAfterMonths === null && take < withdrawal) depletedAfterMonths = m;
    if (m % 12 === 0 || m === months) {
      yearly.push({ year: Math.ceil(m / 12), withdrawn: Math.round(yWithdrawn), growth: Math.round(yGrowth), closingBalance: Math.round(balance) });
      yWithdrawn = 0;
      yGrowth = 0;
      if (m % 12 === 0) withdrawal *= 1 + step;
    }
    if (balance <= 0) {
      if (depletedAfterMonths === null) depletedAfterMonths = m;
      if (m % 12 !== 0 && m !== months) yearly.push({ year: Math.ceil(m / 12), withdrawn: Math.round(yWithdrawn), growth: Math.round(yGrowth), closingBalance: 0 });
      break;
    }
  }

  return {
    totalWithdrawn: Math.round(totalWithdrawn),
    totalGrowth: Math.round(totalGrowth),
    finalBalance: Math.round(balance),
    depletedAfterMonths,
    yearly,
  };
}
