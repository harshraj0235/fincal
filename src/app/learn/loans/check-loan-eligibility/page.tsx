import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CheckLoanEligibilityClient';

export const metadata: Metadata = {
  title: "How to Check Your Loan Eligibility",
  description: "Before applying for a loan, check your eligibility to avoid rejection (which damages credit score). Use this self-assessment tool to know your chances.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/check-loan-eligibility/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
