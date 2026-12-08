# Formula & financial-data review queue

Each item needs owner approval, a cited primary source, and test vectors before it ships (see `approval-matrix.md`).

## Status (2026-12-06, owner-approved in session)

| Item | Status | Where |
|---|---|---|
| FR-1 income tax slabs | **Applied.** One tested engine, `src/lib/tax/incomeTax.ts` (golden vectors in `growth/test/tax-module.test.mjs`), used by the income tax calculator, regime comparison, old-vs-new helper, tax calculator, tax-saving calculator, advance tax engine, CTC/in-hand calculator, tax-year slider and the income-tax-basics lesson. Surcharge with marginal relief added. | FY 2026-27 slabs unchanged by Budget 2026 (Business Today, HDFC Bank, Bajaj Finserv reports, Feb 2026). Confirm against the Finance Act 2026 text when convenient. |
| FR-2 gratuity content | **Applied** (content only; the 15/26 formula was already correct). Central-government ceiling ₹25L from 1 Jan 2024 (DoP&PW OM 30.05.2024), ₹20L exemption for non-covered employees, government ¼-per-half-year formula, Code on Social Security from 21 Nov 2025, fixed-term gratuity after 1 year. | `src/calculators/GratuityCalculator.tsx` |
| FR-3 EPF rate | Open. | |
| FR-4 SIP claims | **Partly applied.** First-person CFP claim removed, 15-15-15 example reworded as an assumption. Category return table still needs a dated source. | `src/calculators/SipCalculator.tsx` |
| FR-5 stale years | **Applied** to tool names and three business-loan page titles. | |
| FR-6 TDS thresholds | **Applied.** Finance Act 2025 thresholds (194J ₹50k, 194-I ₹50k/month, 194A ₹50k / ₹1L seniors, 194H ₹20k at 2%, 194 ₹10k) in the TDS calculator; FD/RD/NSC copy updated; savings-account calculator no longer shows TDS on savings interest (shows taxable interest after 80TTA instead). | `TdsCalculator.tsx`, `FdCalculator.tsx`, `RdCalculator.tsx`, `NscCalculator.tsx`, `SavingsAccountCalculator.tsx` |
| FR-7 author credentials | **Applied.** Unverifiable "Certified Financial Planner" author lines replaced with "MoneyCal Editorial Team"; CFP items removed from credential lists. Other unverified bio claims (e.g. "Former Labour Ministry Consultant", "Outlook Money contributor") were in the same lists; only add back credentials the person can evidence. | blog and news data files |
| FR-8 second tax engine | **Applied.** `calculateIncomeTax` in `src/utils/calculatorUtils.ts` (used by `/calculators/income-tax-calculator/`, the programmatic income-tax pages and the embed) had its own slabs. It had no 87A marginal relief (₹12.8L salary showed ₹63,180 instead of ₹5,200), no surcharge marginal relief (₹51L: ₹12,44,100 instead of ₹11,49,200), and FY 2025-26 used pre-Budget-2025 slabs (₹10L: ₹50,700 instead of ₹0). It now calls the tested engine; deduction caps unchanged. 0 differences against the engine over 180 cases. FY 2024-25 option removed (outside the filing window). | `src/utils/calculatorUtils.ts`, `src/calculators/IncomeTaxCalculator.tsx` |
| FR-9 stale tax copy | **Applied.** "₹7.75 lakh tax-free" claims (daily tip, ultimate tax guide EN/HI, taxation silo data) replaced with the FY 2026-27 figure of ₹12.75 lakh for salaried taxpayers; silo slab list corrected; 80C guide slab labels now show old-regime bands. | `DailyFinanceTip.tsx`, `UltimateTaxGuideClient.tsx`, `taxation2026Data.ts`, `Section80CGuideClient.tsx` |
| FR-11 small savings rates | **Applied; rates approved by the owner 2026-12-08.** `/savings-schemes/` hub and 15 pages read every rate from `src/data/rates/smallSavings.ts`. Check against the DEA notification when convenient; update for Jan–Mar 2027 after the end-December announcement. | See FR-11 below. |
| FR-12 retirement corpus conventions | Open (low). Formula kept as is; `/retirement/` pages use it unchanged. | See FR-12 below. |


## FR-1 · Income Tax Calculator: new-regime slabs are FY 2024-25 (critical)

- **File:** `src/app/tools/income-tax-calculator/IncomeTaxCalculatorClient.tsx` (lines 82-104; FAQ and copy at 342-364 also say "Budget 2024" and "2024-25")
- **Current:** 0–3L 0% · 3–7L 5% · 7–10L 10% · 10–12L 15% · 12–15L 20% · >15L 30%; 87A rebate ≤ ₹7L; marginal relief to ₹7.28L.
- **Finance Act 2025 (FY 2025-26):** 0–4L 0% · 4–8L 5% · 8–12L 10% · 12–16L 15% · 16–20L 20% · 20–24L 25% · >24L 30%; rebate up to ₹60,000 for total income ≤ ₹12L; marginal relief above ₹12L; standard deduction ₹75,000 (salaried); cess 4%.
- **FY 2026-27:** confirm against the Finance Act 2026 and the Income-tax Act, 2025 (in force 1 April 2026) **before** shipping. Record the URLs in `source-registry.md`.
- **Reference + golden tests:** `growth/reference/incomeTaxNewRegime.mjs`, `growth/test/reference-tax.test.mjs`

| Gross salary | Site today | Reference (FY 2025-26) |
|---|---|---|
| ₹10,00,000 | ₹44,200 | ₹0 |
| ₹12,75,000 | ₹83,200 | ₹0 |
| ₹13,00,000 | (check) | ₹26,000 (marginal relief) |
| ₹16,00,000 | ₹1,53,400 | ₹1,13,100 |
| ₹25,00,000 | ₹4,34,200 | ₹3,19,800 |

- **Also check:** the same stale slabs are probably used by `src/calculators/IncomeTaxCalculator.tsx`, `IncomeTaxRegimeComparisonCalculator.tsx`, `tax-tools/old-vs-new-tax-regime-helper`, `tax-year-comparison-slider-tool`, `tools/marketing/tax-bucket-visualizer` and `TaxSavingInvestmentCalculator.tsx`. The best fix is one shared, tested tax module that all of these import.
- Surcharge (above ₹50L, capped at 25% in the new regime, with marginal relief) is not in the reference. Add it with vectors before covering high incomes.

## FR-2 · Gratuity Calculator: content errors

- **File:** `src/calculators/GratuityCalculator.tsx` (contentData, `lastUpdated: 2025-01-20`)
- Government formula is stated as "salary × years × 1/4". Correct per CCS (Pension) rules: ¼ of emoluments for each completed six-monthly period, max 16.5× emoluments, subject to the ceiling.
- The central-government ceiling was raised from ₹20L to ₹25L when DA reached 50% (2024). Verify with the DoP&PW OM.
- "Employer cannot pay beyond ₹20L even voluntarily" is incorrect. The ₹20L figure is the statutory ceiling and the tax-exemption limit for non-government employees, not a ban on paying more.
- The exemption for employees not covered by the Act is stated as ₹10L. It has been ₹20L since the 2019 notification.
- Check the "Gratuity Calculator (New Labour Code 2025)" naming against the Code on Social Security commencement status.

## FR-3 · EPF interest rate

- `src/calculators/EpfCalculator.tsx`: `EPF_INTEREST_RATE = 8.25 // FY 2025-26`. Confirm that the EPFO / Ministry of Labour notification exists; if the FY 2025-26 rate is not yet notified, label it "FY 2024-25 rate (8.25%), assumed".

## FR-4 · SIP return expectations

- `src/calculators/SipCalculator.tsx`: category return tables ("Small-cap 14-18% CAGR") have no source or period. Either cite a source (for example AMFI category averages, with dates) as *historical*, or remove them. Also remove the "As a Certified Financial Planner" first-person claim unless a named, verifiable CFP reviewed the page.

## FR-5 · Tools with stale years in names/copy

- "Advanced Loan Calculator 2024" (`calculatorData.ts`). The full list of files is in `tool-inventory.csv` (`stale_tax_year_flag = review`) and `growth/data/audit-latest.json`.

## FR-10 · CTC calculator: variable pay in monthly in-hand

- `src/lib/salary/ctc.ts` (`computeCtc`, used by `/calculators/ctc-calculator/` and the `/salary/` pages). Tax is computed on gross plus variable pay, and all of it is deducted from monthly in-hand, but the variable pay itself is not added to in-hand. With a bonus, monthly in-hand is understated by the tax on the bonus. Options: show the bonus as a separate annual payout net of its tax, or spread it over 12 months. The `/salary/` pages assume no variable pay, so they are not affected.
- Employee PF is 12% of full basic. Many employers cap it at 12% of the ₹15,000 wage ceiling. Consider an option for this; the `/salary/` pages state the assumption.


## FR-11 · Small savings scheme rates (October–December 2026)

- **What ships:** `/savings-schemes/` (rate table for 12 schemes) and 15 computed pages (PPF, SSY, SCSS, POMIS, NSC). Every rate comes from `src/data/rates/smallSavings.ts`; the maths is the calculators' own loops, moved unchanged into `src/lib/finance/savings.ts` (tests: `growth/test/savings.test.mjs`, including the official NSC table value ₹1,000 → ₹1,449.03 at 7.7%).
- **Rates used:** savings account 4.0%; time deposit 1y 6.9%, 2y 7.0%, 3y 7.1%, 5y 7.5%; 5-year RD 6.7%; SCSS 8.2%; MIS 7.4%; NSC 7.7%; PPF 7.1%; KVP 7.5% (115 months); SSY 8.2%. These are the rates the calculators already use. News reports of the 30 September 2026 announcement say all rates were left unchanged for October–December 2026. The DEA notification and the NSI and India Post rate pages were not reachable from the build environment, so the figures are not yet checked against the primary source.
- **Owner action:** compare the table with the DEA notification for Q3 FY 2026-27, then approve the merge. Mahila Samman Savings Certificate is left out: it closed to new deposits after 31 March 2025.
- **Quarterly upkeep:** rates for January–March 2027 are announced around 31 December 2026. Update `QUARTER`, `VALID_TO` and every rate in the data file from the new notification; the pages rebuild from it.
- **Not changed:** calculator defaults still hard-code their rates. Moving them onto the data file is a separate change.

## FR-12 · Retirement corpus: timing conventions

- `src/calculators/RetirementCalculator.tsx` (now `src/lib/finance/retirement.ts`, used unchanged by `/retirement/`):
  - Corpus = first-year expense × annuity factor at the real return. That treats each year's spending as paid at the end of the year. Spending paid at the start of each year needs a corpus larger by one year of real return (about 1.9% at 8% return and 6% inflation).
  - The required SIP assumes payments at the end of each month. The SIP calculator and `/mutual-funds/` use payments at the start of each month (annuity due), so the retirement SIP is about 1% higher than the SIP calculator would say for the same target.
- Both understate slightly; neither is wrong as a stated convention. Options: switch both to start-of-period (more conservative) and update the pages' wording, or keep and state the convention on the calculator.
