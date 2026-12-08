import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EPFGuideClient';

export const metadata: Metadata = {
  title: 'EPFGuide',
  description: "Explore EPFGuide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/insurance/epfguide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
