import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTComplianceGuideClient';

export const metadata: Metadata = {
  title: 'GSTCompliance Guide',
  description: "Explore GSTCompliance Guide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/business/gstcompliance-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
