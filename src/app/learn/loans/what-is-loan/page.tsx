import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WhatIsLoanClient';

export const metadata: Metadata = {
  title: "What Is a Loan?",
  description: "A loan is money borrowed from a bank, financial institution, or lender that you must repay over time with interest.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/what-is-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
