import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './UltimateTaxGuideClient';

export const metadata: Metadata = {
  title: 'Ultimate Tax Guide',
  description: "Explore Ultimate Tax Guide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/taxation/ultimate-tax-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
