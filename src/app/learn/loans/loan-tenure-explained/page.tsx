import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanTenureExplainedClient';

export const metadata: Metadata = {
  title: "Understanding Loan Tenure",
  description: "Loan tenure is the time period you have to repay your loan completely. It's one of the most important decisions - it affects your monthly EMI and total…",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/loan-tenure-explained/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
