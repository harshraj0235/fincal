import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NISMGuideClient';

export const metadata: Metadata = {
  title: 'NISMGuide',
  description: "Explore NISMGuide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/investing/nismguide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
