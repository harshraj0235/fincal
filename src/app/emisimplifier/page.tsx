import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EMISimplifierClient';

export const metadata: Metadata = {
  title: 'EMISimplifier',
  description: "Explore EMISimplifier on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/emisimplifier/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
