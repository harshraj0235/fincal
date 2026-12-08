import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DirectVsRegularClient';

export const metadata: Metadata = {
  title: 'Direct Vs Regular',
  description: "Explore Direct Vs Regular on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/investing/direct-vs-regular/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
