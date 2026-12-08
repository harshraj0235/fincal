import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ProgrammaticIncomeTaxDispatcherClient';

export const metadata: Metadata = {
  title: 'Programmatic Income Tax Dispatcher',
  description: "Explore Programmatic Income Tax Dispatcher on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/calculators/programmatic-income-tax-dispatcher/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
