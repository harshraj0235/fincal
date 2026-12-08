import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './IpoTargetPageClient';

export const metadata: Metadata = {
  title: 'Ipo Target Page',
  description: "Explore Ipo Target Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/ipo/ipo-target-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
