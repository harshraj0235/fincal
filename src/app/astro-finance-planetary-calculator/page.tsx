import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinancePlanetaryCalculatorClient';

export const metadata: Metadata = {
  title: "Planetary Financial Calculator",
  description: "Understand how planetary positions influence your financial decisions and timing",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-planetary-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
