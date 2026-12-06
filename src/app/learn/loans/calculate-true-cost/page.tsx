import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CalculateTrueCostClient';

export const metadata: Metadata = {
  title: "How to Calculate True Cost of a Loan",
  description: "Don't just look at interest rate! A \"10% loan\" might actually cost you 12-14% when you include processing fees, insurance, GST, and other hidden charges.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/calculate-true-cost/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
