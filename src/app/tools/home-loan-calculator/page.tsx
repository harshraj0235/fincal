import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HomeLoanCalculatorClient';

export const metadata: Metadata = {
  title: "Home Loan Calculator",
  description: "Calculate your home loan EMI, total interest, and affordability. Compare different loan scenarios, analyze tax benefits, and get personalized…",
  alternates: {
    canonical: 'https://moneycal.in/tools/home-loan-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
