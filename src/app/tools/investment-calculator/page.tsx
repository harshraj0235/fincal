import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InvestmentCalculatorClient';

export const metadata: Metadata = {
  title: "Investment Calculator",
  description: "Calculate your investment returns with SIP and lump sum investments. Analyze different scenarios, understand compound growth, and get personalized…",
  alternates: {
    canonical: 'https://moneycal.in/tools/investment-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
