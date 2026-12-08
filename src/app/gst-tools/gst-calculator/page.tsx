import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTCalculatorClient';

export const metadata: Metadata = {
  title: 'GSTCalculator',
  description: "Explore GSTCalculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
