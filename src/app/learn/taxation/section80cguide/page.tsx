import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './Section80CGuideClient';

export const metadata: Metadata = {
  title: 'Section80CGuide',
  description: "Explore Section80CGuide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/taxation/section80cguide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
