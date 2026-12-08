import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FinanceGPTClient';

export const metadata: Metadata = {
  title: 'Finance GPT',
  description: "Explore Finance GPT on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-gpt/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
