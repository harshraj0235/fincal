// Reference implementation (NOT wired into the site) of the new tax regime under section 115BAC
// for FY 2025-26 / AY 2026-27, as amended by the Finance Act 2025. It exists to produce golden
// test vectors for the owner-approved fix of src/app/tools/income-tax-calculator, which still
// uses FY 2024-25 slabs. Before using it for FY 2026-27, verify the rates against the Finance Act 2026
// and the Income-tax Act, 2025 (effective 1 April 2026) and record the source in docs/growth/source-registry.md.
//
// Scope: resident individuals below 60 years under the new regime, total income up to ₹50 lakh
// (no surcharge). Above that it throws instead of returning a wrong number.

export const FY_2025_26_NEW_REGIME = {
  label: 'FY 2025-26 (AY 2026-27), new regime, Finance Act 2025',
  standardDeductionSalaried: 75000,
  slabs: [
    [400000, 0], [800000, 0.05], [1200000, 0.10], [1600000, 0.15], [2000000, 0.20], [2400000, 0.25], [Infinity, 0.30],
  ],
  rebate87A: { incomeLimit: 1200000, maxRebate: 60000 },
  cess: 0.04,
  noSurchargeUpTo: 5000000,
};

export function slabTax(taxable, rules = FY_2025_26_NEW_REGIME) {
  let tax = 0, lower = 0;
  for (const [upper, rate] of rules.slabs) {
    if (taxable > lower) tax += (Math.min(taxable, upper) - lower) * rate;
    lower = upper;
  }
  return tax;
}

export function newRegimeTax({ grossSalary = 0, otherIncome = 0, salaried = true }, rules = FY_2025_26_NEW_REGIME) {
  const std = salaried ? Math.min(rules.standardDeductionSalaried, grossSalary) : 0;
  const taxable = Math.max(0, grossSalary - std + otherIncome);
  if (taxable > rules.noSurchargeUpTo) throw new Error('Reference implementation does not cover surcharge (income above ₹50 lakh)');
  const beforeRebate = slabTax(taxable, rules);
  let afterRebate = beforeRebate;
  if (taxable <= rules.rebate87A.incomeLimit) {
    afterRebate = Math.max(0, beforeRebate - rules.rebate87A.maxRebate);
  } else {
    // Marginal relief: tax cannot exceed the income above the rebate limit.
    afterRebate = Math.min(beforeRebate, taxable - rules.rebate87A.incomeLimit);
  }
  const cess = afterRebate * rules.cess;
  return { taxable, slabTax: beforeRebate, taxAfterRebate: afterRebate, cess, total: Math.round(afterRebate + cess) };
}
