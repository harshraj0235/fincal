import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundSwitchCalculatorClient';

export const metadata: Metadata = {
  title: "Mutual Fund Switch Calculator",
  description: "Calculate the costs and benefits of switching between mutual funds and understand the long-term impact.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-switch-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
