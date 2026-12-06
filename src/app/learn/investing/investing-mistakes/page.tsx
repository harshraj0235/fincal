import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InvestingMistakesClient';

export const metadata: Metadata = {
  title: "Top 10 Investing Mistakes (Cost: ₹5-25 Lakh!)",
  description: "Scenario: You invested ₹5 lakh. Market crashes 30%. You panic, sell everything at ₹3.5 lakh (₹1.5L loss).",
  alternates: {
    canonical: 'https://moneycal.in/learn/investing/investing-mistakes/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
