import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundExpenseRatioCalculatorClient';

export const metadata: Metadata = {
  title: "Mutual Fund Expense Ratio Calculator",
  description: "Calculate the impact of expense ratios on mutual fund returns and compare different fund costs.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-expense-ratio-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
