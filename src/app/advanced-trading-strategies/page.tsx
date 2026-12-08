import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AdvancedTradingStrategiesClient';

export const metadata: Metadata = {
  title: 'Advanced Trading Strategies',
  description: "Explore Advanced Trading Strategies on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/advanced-trading-strategies/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
