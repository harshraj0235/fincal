import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EMICalculatorGuideClient';

export const metadata: Metadata = {
  title: 'Home Loans: EMI Calculator',
  description: "Home Loans: EMI Calculator — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/home-loans/emicalculator-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
