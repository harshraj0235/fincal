// Retirement corpus maths: the formula in src/calculators/RetirementCalculator.tsx, moved here unchanged so the
// /retirement/ pages and the calculator agree. Tests: growth/test/retirement.test.mjs
// Conventions (kept as in the calculator; see FR-12 in docs/growth/formula-review-queue.md):
//   corpus  = first-year expense x annuity factor at the real (inflation-adjusted) post-retirement return
//   SIP     = monthly payment at the end of each month that builds the shortfall

export type RetirementInput = {
  currentAge: number;
  retirementAge: number;
  lifeExpectancy: number;
  monthlyExpenses: number;
  /** % a year */
  inflation: number;
  postRetirementReturn: number;
  preRetirementReturn: number;
  existingCorpus: number;
};

export function retirementPlan(i: RetirementInput) {
  const yearsToRetirement = Math.max(1, i.retirementAge - i.currentAge);
  const yearsInRetirement = Math.max(1, i.lifeExpectancy - i.retirementAge);
  const futureMonthlyExpense = i.monthlyExpenses * Math.pow(1 + i.inflation / 100, yearsToRetirement);
  const futureAnnualExpense = futureMonthlyExpense * 12;
  const inflationAdjustedReturn = (1 + i.postRetirementReturn / 100) / (1 + i.inflation / 100) - 1;
  const requiredCorpus =
    inflationAdjustedReturn === 0
      ? futureAnnualExpense * yearsInRetirement
      : (futureAnnualExpense * (1 - Math.pow(1 + inflationAdjustedReturn, -yearsInRetirement))) / inflationAdjustedReturn;
  const fvExistingCorpus = i.existingCorpus * Math.pow(1 + i.preRetirementReturn / 100, yearsToRetirement);
  const shortfall = Math.max(0, requiredCorpus - fvExistingCorpus);
  const monthlyRate = i.preRetirementReturn / 100 / 12;
  const months = yearsToRetirement * 12;
  const requiredSip = shortfall > 0 ? (shortfall * monthlyRate) / (Math.pow(1 + monthlyRate, months) - 1) : 0;
  return { yearsToRetirement, yearsInRetirement, futureMonthlyExpense, requiredCorpus, fvExistingCorpus, shortfall, requiredSip };
}
