import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NetWorthCalculatorClient';

export const metadata: Metadata = {
  title: 'Net Worth Calculator',
  description: "Explore Net Worth Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/net-worth-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
