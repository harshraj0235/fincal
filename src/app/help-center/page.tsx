import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HelpCenterClient';

export const metadata: Metadata = {
  title: 'Help Center',
  description: "Explore Help Center on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/help-center/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
