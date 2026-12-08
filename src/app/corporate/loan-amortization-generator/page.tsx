import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanAmortizationGeneratorClient';

export const metadata: Metadata = {
  title: 'Loan Amortization Generator',
  description: "Explore Loan Amortization Generator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/corporate/loan-amortization-generator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
