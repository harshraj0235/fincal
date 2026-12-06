import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanAgreementGuideClient';

export const metadata: Metadata = {
  title: "Complete Guide to Loan Agreements",
  description: "A loan agreement is a legally binding contract. Hidden charges, unfavorable terms, and fine print can cost you lakhs of rupees.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/loan-agreement-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
