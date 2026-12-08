import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AdSenseVerificationClient';

export const metadata: Metadata = {
  title: 'Ad Sense Verification',
  description: "Explore Ad Sense Verification on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/ad-sense-verification/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
