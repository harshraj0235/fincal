import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LumpsumCalculatorClient';

export const metadata: Metadata = {
  title: "Lumpsum Investment Calculator",
  description: "Calculate the potential returns from your lumpsum investment with detailed analysis of maturity value, gains, and inflation-adjusted returns.",
  alternates: {
    canonical: 'https://moneycal.in/tools/lumpsum-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
