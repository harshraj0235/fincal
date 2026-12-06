import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DebtPayoffCalculatorClient';

export const metadata: Metadata = {
  title: "Debt Payoff Calculator",
  description: "Compare debt payoff strategies using Snowball vs Avalanche methods. Find the best approach to eliminate your debt and save money on interest.",
  alternates: {
    canonical: 'https://moneycal.in/tools/debt-payoff-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
