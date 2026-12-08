// CAGR and salary-hike maths. Tests: growth/test/cagr-hike.test.mjs

/** Compound annual growth rate, in %, from a start value to an end value over `years`. */
export function cagr(start: number, end: number, years: number): number {
  if (start <= 0 || end <= 0 || years <= 0) return NaN;
  return (Math.pow(end / start, 1 / years) - 1) * 100;
}

/** Value after `years` growing at `ratePct` a year. */
export const grow = (start: number, ratePct: number, years: number) => start * Math.pow(1 + ratePct / 100, years);

/** Total (absolute) return in %. */
export const absoluteReturn = (start: number, end: number) => ((end - start) / start) * 100;

/** Years to grow from start to target at ratePct a year. */
export const yearsTo = (start: number, target: number, ratePct: number) => Math.log(target / start) / Math.log(1 + ratePct / 100);

export function salaryHike(current: number, hikePct: number, inflationPct: number) {
  const next = current * (1 + hikePct / 100);
  /** Raise after inflation, in %: what the new salary buys compared with today. */
  const realPct = ((1 + hikePct / 100) / (1 + inflationPct / 100) - 1) * 100;
  return { next, increase: next - current, monthlyIncrease: (next - current) / 12, realPct };
}

/** Hike % from an old and a new salary. */
export const hikePct = (oldSalary: number, newSalary: number) => ((newSalary - oldSalary) / oldSalary) * 100;
