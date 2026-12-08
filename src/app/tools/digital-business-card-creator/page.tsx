import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DigitalBusinessCardCreatorClient';

export const metadata: Metadata = {
  title: 'Digital Business Card Creator',
  description: "Explore Digital Business Card Creator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/digital-business-card-creator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
