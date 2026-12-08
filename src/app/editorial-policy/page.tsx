import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EditorialPolicyClient';

export const metadata: Metadata = {
  title: 'Editorial Policy',
  description: "Explore Editorial Policy on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/editorial-policy/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
