import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ProgrammaticMasterDispatcherClient';

export const metadata: Metadata = {
  title: 'Programmatic Master Dispatcher',
  description: "Explore Programmatic Master Dispatcher on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/calculators/programmatic-master-dispatcher/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
