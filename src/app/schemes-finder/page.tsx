import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SchemesFinderClient';

export const metadata: Metadata = {
  title: 'Schemes Finder',
  description: "Explore Schemes Finder on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/schemes-finder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
