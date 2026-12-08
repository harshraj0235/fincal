import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NPSGuideClient';

export const metadata: Metadata = {
  title: 'NPSGuide',
  description: "Explore NPSGuide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/insurance/npsguide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
