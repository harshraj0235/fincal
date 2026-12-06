import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HowBanksEvaluateClient';

export const metadata: Metadata = {
  title: "How Banks Evaluate Loan Applications",
  description: "When you apply for a loan, banks assess your creditworthiness - your ability and willingness to repay.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/how-banks-evaluate/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
