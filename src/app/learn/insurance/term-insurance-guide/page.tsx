import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TermInsuranceGuideClient';

export const metadata: Metadata = {
  title: "Term Insurance Complete Guide",
  description: "Term insurance is pure life cover - if you die during the policy term, your family gets the sum assured (e.g., ₹1 crore).",
  alternates: {
    canonical: 'https://moneycal.in/learn/insurance/term-insurance-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
