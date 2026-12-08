import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './UPICompleteGuideClient';

export const metadata: Metadata = {
  title: 'UPIComplete Guide',
  description: "Explore UPIComplete Guide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/fintech/upicomplete-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
