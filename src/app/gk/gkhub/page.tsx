import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GKHubClient';

export const metadata: Metadata = {
  title: 'GKHub',
  description: "Explore GKHub on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/gk/gkhub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
