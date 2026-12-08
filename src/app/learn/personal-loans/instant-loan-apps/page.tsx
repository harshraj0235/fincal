import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InstantLoanAppsClient';

export const metadata: Metadata = {
  title: 'Personal Loans: Instant Loan Apps',
  description: "Personal Loans: Instant Loan Apps — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/instant-loan-apps/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
