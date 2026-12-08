import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EmotionalInvestingClient';

export const metadata: Metadata = {
  title: 'Emotional Investing',
  description: "Explore Emotional Investing on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/behavioural/emotional-investing/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
