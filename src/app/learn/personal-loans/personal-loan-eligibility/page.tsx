import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PersonalLoanEligibilityClient';

export const metadata: Metadata = {
  title: 'Personal Loan Eligibility',
  description: "Personal Loan Eligibility — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/personal-loan-eligibility/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
