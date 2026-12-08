import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MaximizingReturnsClient';

export const metadata: Metadata = {
  title: 'Maximizing Returns',
  description: "Explore Maximizing Returns on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/savings-bank/maximizing-returns/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
