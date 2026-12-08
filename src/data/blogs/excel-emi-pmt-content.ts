// Body for "How to Calculate Home Loan EMI in Excel". Every number below was checked against the
// standard reducing-balance EMI formula (P = 30,00,000, 8.5% a year, 240 months).
export const excelEmiTitle = 'How to Calculate Home Loan EMI in Excel (PMT Formula with Example)';
export const excelEmiExcerpt =
  'The exact Excel formulas for home loan EMI: PMT for the instalment, IPMT and PPMT for the interest and principal in any month, and CUMIPMT for a year\'s interest, with a worked ₹30 lakh example.';

export const excelEmiContent = [
  {
    type: 'paragraph',
    content:
      'Excel has a built-in function for loan EMIs, so you do not need to type the long EMI formula by hand. This guide shows the formulas to use, explains each argument, and works through a ₹30 lakh home loan at 8.5% for 20 years so you can check your own sheet against it.',
  },
  { type: 'heading', content: 'The EMI formula in Excel: PMT' },
  {
    type: 'paragraph',
    content:
      'Use =PMT(rate, nper, pv). For a monthly EMI, rate is the annual interest rate divided by 12, nper is the number of monthly instalments (years × 12), and pv is the loan amount. Put a minus sign before the loan amount so the EMI comes out as a positive number.',
  },
  {
    type: 'list',
    items: [
      'Example: =PMT(8.5%/12, 240, -3000000) returns 26,034.70, so the EMI is ₹26,035 a month.',
      'With cells: if B1 holds the loan amount, B2 the annual rate (8.5%) and B3 the tenure in years, use =PMT(B2/12, B3*12, -B1).',
      'Always divide the rate by 12 and multiply the years by 12. Using the annual rate with monthly periods is the most common mistake and gives a wildly wrong EMI.',
    ],
  },
  { type: 'heading', content: 'Interest and principal in any month: IPMT and PPMT' },
  {
    type: 'paragraph',
    content:
      'Each EMI is part interest and part principal. IPMT gives the interest part and PPMT the principal part for a given month. Both take the month number as the second argument.',
  },
  {
    type: 'list',
    items: [
      'Interest in month 1: =IPMT(8.5%/12, 1, 240, -3000000) returns 21,250.00.',
      'Principal in month 1: =PPMT(8.5%/12, 1, 240, -3000000) returns 4,784.70.',
      'The two always add up to the EMI: 21,250.00 + 4,784.70 = 26,034.70.',
      'In the early years most of the EMI is interest. This is why prepaying early saves the most interest.',
    ],
  },
  { type: 'heading', content: 'Interest paid in a year: CUMIPMT' },
  {
    type: 'paragraph',
    content:
      'To see the interest you pay in the first year (useful for the Section 24(b) home loan interest deduction under the old tax regime), use =CUMIPMT(rate, nper, pv, start_period, end_period, type). Here pv is entered as a positive number and type is 0 because EMIs are paid at the end of each month.',
  },
  {
    type: 'list',
    items: [
      'Year 1 interest: =CUMIPMT(8.5%/12, 240, 3000000, 1, 12, 0) returns about -2,52,709. The minus sign only means money paid out.',
      'Year 1 principal: =CUMPRINC(8.5%/12, 240, 3000000, 1, 12, 0) returns about -59,707.',
      'Outstanding balance after 12 EMIs: 30,00,000 − 59,707 = about ₹29,40,293.',
    ],
  },
  { type: 'heading', content: 'Build a month-by-month schedule' },
  {
    type: 'list',
    items: [
      'Column A: month number 1 to 240.',
      'Column B (opening balance): first row =B1 (the loan amount); later rows equal the previous row\'s closing balance.',
      'Column C (interest): =B5*$B$2/12, using your opening-balance cell.',
      'Column D (principal): =$B$4-C5, where B4 holds the EMI from PMT.',
      'Column E (closing balance): =B5-D5. Fill down; the last row should end at zero (or a few paise because of rounding).',
    ],
  },
  { type: 'heading', content: 'Total interest over the loan' },
  {
    type: 'paragraph',
    content:
      'Multiply the EMI by the number of months and subtract the loan amount. For the example: 26,034.70 × 240 = about ₹62,48,327 paid in total, of which about ₹32,48,327 is interest. The interest is more than the original loan, which is normal for a 20-year tenure.',
  },
  { type: 'heading', content: 'Check your sheet' },
  {
    type: 'paragraph',
    content:
      'Enter the same loan amount, rate and tenure in the [MoneyCal EMI calculator](/calculators/emi-calculator/). The EMI should match your PMT result to the rupee. If it does not, the usual cause is the rate not divided by 12 or the tenure entered in years instead of months.',
  },
  {
    type: 'paragraph',
    content:
      'Banks may round the EMI and may charge interest from the disbursement date, so your first EMI or the bank\'s schedule can differ slightly from the sheet. Use the bank\'s sanction letter for the exact figures.',
  },
];
