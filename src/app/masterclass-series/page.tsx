import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MasterclassSeriesClient';

export const metadata: Metadata = {
  title: 'Masterclass Series',
  description: "Explore Masterclass Series on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/masterclass-series/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
