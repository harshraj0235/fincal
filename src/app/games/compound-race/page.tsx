import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CompoundRaceClient';

export const metadata: Metadata = {
  title: 'Compound Race',
  description: "Explore Compound Race on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/games/compound-race/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
