import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanApprovalClient';

export const metadata: Metadata = {
  title: 'Credit Score: Loan Approval Impact',
  description: "Credit Score: Loan Approval Impact — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-score/loan-approval/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
