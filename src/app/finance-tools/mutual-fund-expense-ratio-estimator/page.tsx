import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundExpenseRatioEstimatorClient';

export const metadata: Metadata = {
  title: "Mutual Fund Expense Ratio Estimator",
  description: "Calculate mutual fund expense ratios and their impact on returns. Understand how fund costs affect your investment performance.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-expense-ratio-estimator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
