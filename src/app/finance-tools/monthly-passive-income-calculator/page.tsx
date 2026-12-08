import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MonthlyPassiveIncomeCalculatorClient';

export const metadata: Metadata = {
  title: 'Monthly Passive Income Calculator',
  description: "Explore Monthly Passive Income Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/monthly-passive-income-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
