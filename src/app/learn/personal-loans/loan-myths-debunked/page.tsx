import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanMythsDebunkedClient';

export const metadata: Metadata = {
  title: 'Loan Myths Debunked',
  description: "Explore Loan Myths Debunked on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/loan-myths-debunked/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
