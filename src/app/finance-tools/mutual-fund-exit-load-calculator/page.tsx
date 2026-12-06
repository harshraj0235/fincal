import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundExitLoadCalculatorClient';

export const metadata: Metadata = {
  title: "Mutual Fund Exit Load Calculator",
  description: "Calculate exit load charges when redeeming mutual fund units and understand their impact on returns.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-exit-load-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
