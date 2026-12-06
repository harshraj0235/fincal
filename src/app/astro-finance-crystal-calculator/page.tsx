import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceCrystalCalculatorClient';

export const metadata: Metadata = {
  title: "Crystal & Feng Shui Calculator",
  description: "Discover the perfect crystals and feng shui arrangements for financial success based on your zodiac sign",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-crystal-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
