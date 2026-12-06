import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EligibilityCalculatorClient';

export const metadata: Metadata = {
  title: "Gold Loan Eligibility Calculator स्वर्ण ऋण पात्रता कैलकुलेटर",
  description: "Calculate your gold loan amount instantly based on your gold's weight, purity, and current market rates.",
  alternates: {
    canonical: 'https://moneycal.in/learn/gold-loans/eligibility-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
