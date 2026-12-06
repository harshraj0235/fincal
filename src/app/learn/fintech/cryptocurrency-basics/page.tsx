import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CryptocurrencyBasicsClient';

export const metadata: Metadata = {
  title: "Cryptocurrency Basics",
  description: "Crypto is extremely volatile (can lose 50-90% value). Only invest money you can afford to lose completely. Not for beginners or retirement savings!",
  alternates: {
    canonical: 'https://moneycal.in/learn/fintech/cryptocurrency-basics/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
