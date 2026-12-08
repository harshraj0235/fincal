import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InterestRatesClient';

export const metadata: Metadata = {
  title: 'Interest Rates',
  description: "Explore Interest Rates on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/interest-rates/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
