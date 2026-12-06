import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ImprovingApprovalChancesClient';

export const metadata: Metadata = {
  title: "Improving Personal Loan Approval Chances",
  description: "Proven strategies to boost your loan approval chances and get better interest rates",
  alternates: {
    canonical: 'https://moneycal.in/learn/personal-loans/improving-approval-chances/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
