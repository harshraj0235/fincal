import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PPFGuideClient';

export const metadata: Metadata = {
  title: 'PPFGuide',
  description: "Explore PPFGuide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/insurance/ppfguide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
