import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanRejectionReasonsClient';

export const metadata: Metadata = {
  title: "Personal Loan Rejection Reasons",
  description: "Understand why loans get rejected and learn how to avoid common mistakes that lead to rejection",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/loan-rejection-reasons/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
