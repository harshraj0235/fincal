import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CryptocurrencyGuideClient';

export const metadata: Metadata = {
  title: "Cryptocurrency Investment",
  description: "Crypto can lose 50-90% value overnight. Only invest 1-5% of portfolio. Not for retirement or emergency funds!",
  alternates: {
    canonical: 'https://moneycal.in/learn/advanced/cryptocurrency-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
