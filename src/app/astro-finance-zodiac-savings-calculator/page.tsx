import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceZodiacSavingsCalculatorClient';

export const metadata: Metadata = {
  title: 'Astro Finance Zodiac Savings Calculator',
  description: "Explore Astro Finance Zodiac Savings Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-zodiac-savings-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
