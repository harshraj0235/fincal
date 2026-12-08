import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPMasteryClient';

export const metadata: Metadata = {
  title: 'SIPMastery',
  description: "Explore SIPMastery on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/investing/sipmastery/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
