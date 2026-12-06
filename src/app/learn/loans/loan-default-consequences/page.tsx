import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanDefaultConsequencesClient';

export const metadata: Metadata = {
  title: "What Happens If You Default on a Loan?",
  description: "Defaulting on a loan has severe, long-lasting consequences that affect your financial life for years.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/loan-default-consequences/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
