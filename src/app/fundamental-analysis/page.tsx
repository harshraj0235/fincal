import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FundamentalAnalysisClient';

export const metadata: Metadata = {
  title: 'Fundamental Analysis',
  description: "Explore Fundamental Analysis on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/fundamental-analysis/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
