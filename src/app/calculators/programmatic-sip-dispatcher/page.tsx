import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ProgrammaticSipDispatcherClient';

export const metadata: Metadata = {
  title: 'Programmatic Sip Dispatcher',
  description: "Explore Programmatic Sip Dispatcher on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/calculators/programmatic-sip-dispatcher/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
