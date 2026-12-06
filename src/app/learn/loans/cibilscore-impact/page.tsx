import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CIBILScoreImpactClient';

export const metadata: Metadata = {
  title: "How CIBIL Score Impacts Loan Approval",
  description: "100-point score improvement can save 1-2% interest = ₹2-5L on ₹50L, 20-year loan!",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/cibilscore-impact/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
