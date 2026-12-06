import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CreditScoreCalculatorClient';

export const metadata: Metadata = {
  title: "Credit Score Calculator",
  description: "Analyze your credit score and get personalized recommendations to improve it. Understand loan eligibility, interest rates, and credit improvement…",
  alternates: {
    canonical: 'https://moneycal.in/tools/credit-score-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
