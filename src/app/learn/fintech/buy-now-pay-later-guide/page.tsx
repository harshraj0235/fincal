import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BuyNowPayLaterGuideClient';

export const metadata: Metadata = {
  title: 'Buy Now Pay Later Guide',
  description: "Explore Buy Now Pay Later Guide on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/fintech/buy-now-pay-later-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
