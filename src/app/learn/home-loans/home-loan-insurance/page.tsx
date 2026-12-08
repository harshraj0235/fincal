import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HomeLoanInsuranceClient';

export const metadata: Metadata = {
  title: 'Home Loan Insurance',
  description: "Home Loan Insurance — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/home-loan-insurance/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
