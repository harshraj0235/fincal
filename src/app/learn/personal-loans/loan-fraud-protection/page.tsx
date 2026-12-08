import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanFraudProtectionClient';

export const metadata: Metadata = {
  title: 'Loan Fraud Protection',
  description: "Explore Loan Fraud Protection on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/loan-fraud-protection/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
