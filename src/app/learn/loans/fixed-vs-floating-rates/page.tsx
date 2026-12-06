import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FixedVsFloatingRatesClient';

export const metadata: Metadata = {
  title: "Fixed vs Floating Interest Rates",
  description: "When taking a loan, you must choose between fixed and floating interest rates. This choice affects your EMI, total cost, and financial planning for…",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/fixed-vs-floating-rates/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
