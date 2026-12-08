import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RealEstateInvestmentClient';

export const metadata: Metadata = {
  title: 'Real Estate Investment',
  description: "Explore Real Estate Investment on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/advanced/real-estate-investment/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
