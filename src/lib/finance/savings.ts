// Small savings scheme maths. Each function is the loop the matching calculator already uses, moved here unchanged
// so the /savings-schemes/ pages and the tools agree. Tests: growth/test/savings.test.mjs
//   ppfMonthly      src/engine/configs/ppfConfig.ts (maturityValue)
//   ppfStartOfYear  same loop as the SSY calculator: the full year's deposit made by 5 April
//   ssy             src/calculators/SukanyaSamriddhiCalculator.tsx
//   scss            src/calculators/ScssCalculator.tsx
//   mis             src/calculators/PostOfficeMisCalculator.tsx
//   nsc             src/calculators/NscCalculator.tsx

export type YearRow = { year: number; deposit: number; interest: number; balance: number };

/** PPF with the yearly amount paid in 12 equal monthly deposits, each before the 5th. */
export function ppfMonthly(yearly: number, ratePct: number, years: number): number {
  const r = ratePct / 100;
  const monthlyDeposit = yearly / 12;
  let balance = 0;
  for (let yr = 1; yr <= years; yr++) {
    let yearInterest = 0;
    let monthlyBalance = balance;
    for (let m = 1; m <= 12; m++) {
      monthlyBalance += monthlyDeposit;
      yearInterest += (monthlyBalance * r) / 12;
    }
    balance += yearly + yearInterest;
  }
  return balance;
}

/** Deposit at the start of each year for `depositYears`, then interest only until `totalYears`; compounded yearly. */
export function yearlyDepositSchedule(yearly: number, ratePct: number, depositYears: number, totalYears = depositYears): YearRow[] {
  const rows: YearRow[] = [];
  let balance = 0;
  for (let year = 1; year <= totalYears; year++) {
    const deposit = year <= depositYears ? yearly : 0;
    balance += deposit;
    const interest = balance * (ratePct / 100);
    balance += interest;
    rows.push({ year, deposit, interest, balance });
  }
  return rows;
}

export const ppfStartOfYear = (yearly: number, ratePct: number, years: number) => yearlyDepositSchedule(yearly, ratePct, years);

/** SSY: deposits for 15 years, maturity 21 years after opening. */
export const ssy = (yearly: number, ratePct: number) => yearlyDepositSchedule(yearly, ratePct, 15, 21);

/** SCSS: simple interest paid every quarter for 5 years; the deposit is returned at maturity. */
export function scss(deposit: number, ratePct: number) {
  const annual = deposit * (ratePct / 100);
  return { quarterly: annual / 4, annual, total: annual * 5 };
}

/** POMIS: simple interest paid every month for 5 years; the deposit is returned at maturity. */
export function mis(deposit: number, ratePct: number) {
  const annual = deposit * (ratePct / 100);
  return { monthly: annual / 12, annual, total: annual * 5 };
}

/** NSC: compounded yearly for 5 years, paid at maturity. */
export function nsc(deposit: number, ratePct: number, years = 5): YearRow[] {
  const rows: YearRow[] = [];
  let balance = deposit;
  for (let year = 1; year <= years; year++) {
    const interest = balance * (ratePct / 100);
    balance += interest;
    rows.push({ year, deposit: year === 1 ? deposit : 0, interest, balance });
  }
  return rows;
}
