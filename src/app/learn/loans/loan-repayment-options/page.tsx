import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanRepaymentOptionsClient';

export const metadata: Metadata = {
  title: "Loan Repayment Options You Should Know",
  description: "Most borrowers only know about standard EMI, but banks offer multiple repayment methods. Choosing the right one can save you lakhs in interest or give you…",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/loan-repayment-options/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
