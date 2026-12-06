// CTC to in-hand salary. Moved unchanged out of src/calculators/CtcCalculator.tsx so the calculator and the
// /salary/ scenario pages share one implementation. Formula changes need review (docs/growth/formula-review-queue.md).
// Plain TypeScript so `npm test --prefix growth` can import it. Tests: growth/test/salary-ctc.test.mjs
import { computeIncomeTax } from '../tax/incomeTax.ts';

export interface CtcInput {
  annualCtc: number;
  variablePay: number;
  basicPercent: number;
  includeEmployerPf: boolean;
  includeGratuity: boolean;
  /** Monthly professional tax. */
  professionalTax: number;
  tdsMode: 'new' | 'old' | 'manual';
  /** Monthly TDS, used only when tdsMode is 'manual'. */
  estimatedTds?: number;
}

export function computeCtc(i: CtcInput) {
  const annualFixedCtc = i.annualCtc - i.variablePay;
  // Fixed CTC = Gross + employer PF (12% of basic) + gratuity (4.81% of basic); basic is a % of gross.
  const pfMultiplier = i.includeEmployerPf ? 0.12 : 0;
  const gratuityMultiplier = i.includeGratuity ? 0.0481 : 0;
  const basicRatio = i.basicPercent / 100;
  const grossDivisor = 1 + basicRatio * pfMultiplier + basicRatio * gratuityMultiplier;

  const annualGross = Math.round(annualFixedCtc / grossDivisor);
  const annualBasic = Math.round(annualGross * basicRatio);
  const annualEmployerPf = Math.round(annualBasic * pfMultiplier);
  const annualGratuity = Math.round(annualBasic * gratuityMultiplier);

  const annualEmployeePf = i.includeEmployerPf ? annualEmployerPf : 0; // usually equal to employer PF
  const annualPt = i.professionalTax * 12;
  // Income tax from the shared engine. Taxable salary includes variable pay. Old regime: employee PF counts
  // under 80C (cap ₹1.5L) and professional tax is deductible u/s 16(iii); neither is allowed in the new regime.
  const annualTds = i.tdsMode === 'manual' ? (i.estimatedTds ?? 0) * 12 : computeIncomeTax({
    regime: i.tdsMode,
    salary: annualGross + i.variablePay,
    deductions: i.tdsMode === 'old' ? Math.min(annualEmployeePf, 150000) + annualPt : 0,
  }).totalTax;

  const totalAnnualDeductions = annualEmployeePf + annualPt + annualTds;
  const annualInHand = annualGross - totalAnnualDeductions;

  return {
    annualFixedCtc,
    annualGross,
    annualBasic,
    annualEmployerPf,
    annualGratuity,
    annualEmployeePf,
    annualPt,
    annualTds,
    totalAnnualDeductions,
    annualInHand,
    monthlyGross: Math.round(annualGross / 12),
    monthlyBasic: Math.round(annualBasic / 12),
    monthlyEmployeePf: Math.round(annualEmployeePf / 12),
    monthlyInHand: Math.round(annualInHand / 12),
    monthlyPt: i.professionalTax,
    monthlyTds: Math.round(annualTds / 12),
  };
}
