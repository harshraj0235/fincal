import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MoneycalGKClient';

export const metadata: Metadata = {
  title: 'Moneycal GK',
  description: "Explore Moneycal GK on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/moneycal-gk/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
