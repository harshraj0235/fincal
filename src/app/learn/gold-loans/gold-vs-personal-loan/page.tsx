import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GoldVsPersonalLoanClient';

export const metadata: Metadata = {
  title: 'Gold Loans: Gold vs Personal Loan',
  description: "Gold Loans: Gold vs Personal Loan — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/gold-loans/gold-vs-personal-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
