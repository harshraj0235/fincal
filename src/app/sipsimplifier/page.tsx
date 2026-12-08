import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPSimplifierClient';

export const metadata: Metadata = {
  title: 'SIPSimplifier',
  description: "Explore SIPSimplifier on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/sipsimplifier/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
