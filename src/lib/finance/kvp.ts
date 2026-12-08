// Kisan Vikas Patra: the deposit doubles at maturity. The government fixes the maturity period with each rate
// change; the current period and rate are in src/data/rates/smallSavings.ts. Tests: growth/test/cagr-hike.test.mjs
import { KVP_MONTHS, rateOf } from '../../data/rates/smallSavings.ts';

export function kvp(deposit: number, purchase: Date) {
  const maturityDate = new Date(purchase);
  maturityDate.setMonth(maturityDate.getMonth() + KVP_MONTHS);
  return {
    deposit,
    maturityValue: deposit * 2,
    interest: deposit,
    months: KVP_MONTHS,
    maturityDate,
    rate: rateOf('kvp'),
    /** Yearly rate that doubles money in KVP_MONTHS months, compounded yearly. */
    effectivePct: (Math.pow(2, 12 / KVP_MONTHS) - 1) * 100,
  };
}
