import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceNakshatraCalculatorClient';

export const metadata: Metadata = {
  title: "Nakshatra Financial Calculator",
  description: "Discover your financial destiny based on your birth star (Nakshatra) in Vedic astrology",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-nakshatra-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
