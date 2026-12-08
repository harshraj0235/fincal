import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ChooseBestLoanClient';

export const metadata: Metadata = {
  title: 'Home Loans: Choose Best Loan',
  description: "Home Loans: Choose Best Loan — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/choose-best-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
