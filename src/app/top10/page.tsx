import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './Top10Client';

export const metadata: Metadata = {
  title: 'Top10',
  description: "Explore Top10 on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/top10/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
