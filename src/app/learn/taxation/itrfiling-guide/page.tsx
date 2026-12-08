import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ITRFilingGuideClient';

export const metadata: Metadata = {
  title: 'ITRFiling Guide',
  description: "Explore ITRFiling Guide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/taxation/itrfiling-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
