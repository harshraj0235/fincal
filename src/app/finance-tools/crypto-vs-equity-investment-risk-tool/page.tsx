import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CryptoVsEquityInvestmentRiskToolClient';

export const metadata: Metadata = {
  title: 'Crypto Vs Equity Investment Risk Tool',
  description: "Explore Crypto Vs Equity Investment Risk Tool on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/crypto-vs-equity-investment-risk-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
