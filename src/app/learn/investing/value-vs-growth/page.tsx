import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ValueVsGrowthClient';

export const metadata: Metadata = {
  title: 'Value Vs Growth',
  description: "Explore Value Vs Growth on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/investing/value-vs-growth/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
