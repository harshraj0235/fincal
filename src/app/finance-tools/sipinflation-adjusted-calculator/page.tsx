import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPInflationAdjustedCalculatorClient';

export const metadata: Metadata = {
  title: "SIP Inflation-Adjusted Calculator",
  description: "Calculate inflation-adjusted returns for SIP investments. Understand how inflation affects your real returns and purchasing power over time.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/sipinflation-adjusted-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
