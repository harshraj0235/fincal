import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TwoWheelerTrackerClient';

export const metadata: Metadata = {
  title: 'Two Wheeler Tracker',
  description: "Explore Two Wheeler Tracker on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/two-wheeler-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
