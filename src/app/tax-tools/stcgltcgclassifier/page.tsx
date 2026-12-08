import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './STCGLTCGClassifierClient';

export const metadata: Metadata = {
  title: 'STCGLTCGClassifier',
  description: "Explore STCGLTCGClassifier on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/stcgltcgclassifier/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
