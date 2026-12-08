import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanClosureProcessClient';

export const metadata: Metadata = {
  title: 'Loan Closure Process',
  description: "Explore Loan Closure Process on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/loan-closure-process/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
