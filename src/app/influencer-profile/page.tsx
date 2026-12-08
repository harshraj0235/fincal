import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InfluencerProfileClient';

export const metadata: Metadata = {
  title: 'Influencer Profile',
  description: "Explore Influencer Profile on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/influencer-profile/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
