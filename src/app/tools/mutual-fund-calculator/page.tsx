import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundCalculatorClient';

export const metadata: Metadata = {
  title: "Mutual Fund Calculator",
  description: "Calculate your mutual fund returns with SIP and lump sum investments. Analyze different fund types, risk levels, tax implications, and get personalized…",
  alternates: {
    canonical: 'https://moneycal.in/tools/mutual-fund-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
