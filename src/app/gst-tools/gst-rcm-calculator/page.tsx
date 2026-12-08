import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTRCMCalculatorClient';

export const metadata: Metadata = {
  title: 'GSTRCMCalculator',
  description: "Explore GSTRCMCalculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-rcm-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
