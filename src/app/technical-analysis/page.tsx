import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TechnicalAnalysisClient';

export const metadata: Metadata = {
  title: 'Technical Analysis',
  description: "Explore Technical Analysis on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/technical-analysis/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
