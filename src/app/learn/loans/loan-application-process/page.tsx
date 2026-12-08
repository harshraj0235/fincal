import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanApplicationProcessClient';

export const metadata: Metadata = {
  title: 'Loan Application Process',
  description: "Explore Loan Application Process on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/loan-application-process/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
