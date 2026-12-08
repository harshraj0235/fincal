import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HomeLoanEligibilityClient';

export const metadata: Metadata = {
  title: 'Home Loan Eligibility',
  description: "Home Loan Eligibility — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/home-loan-eligibility/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
