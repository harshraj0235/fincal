import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CookiePolicyClient';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: "Explore Cookie Policy on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/cookie-policy/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
