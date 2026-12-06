import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PersonalLoanCalculatorClient';

export const metadata: Metadata = {
  title: "Personal Loan Calculator",
  description: "Calculate your personal loan EMI, total interest, and eligibility. Compare different lenders, analyze loan scenarios, and get personalized recommendations…",
  alternates: {
    canonical: 'https://moneycal.in/tools/personal-loan-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
