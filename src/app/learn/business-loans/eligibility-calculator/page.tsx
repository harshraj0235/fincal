import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EligibilityCalculatorClient';

export const metadata: Metadata = {
  title: "Business Loan Eligibility Calculator व्यापारिक ऋण पात्रता कैलकुलेटर",
  description: "Instantly check your business loan eligibility and get personalized recommendations. Calculate maximum loan amount based on your business profile and…",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/eligibility-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
