import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ReferralMessageBuilderClient';

export const metadata: Metadata = {
  title: 'Referral Message Builder',
  description: "Explore Referral Message Builder on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/marketing/referral-message-builder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
