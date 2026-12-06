import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceCompatibilityCalculatorClient';

export const metadata: Metadata = {
  title: "Financial Compatibility Calculator",
  description: "Discover how well your zodiac signs work together in financial matters, business partnerships, and investments",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-compatibility-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
