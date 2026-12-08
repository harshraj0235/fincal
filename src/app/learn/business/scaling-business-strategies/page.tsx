import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ScalingBusinessStrategiesClient';

export const metadata: Metadata = {
  title: 'Scaling Business Strategies',
  description: "Explore Scaling Business Strategies on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/business/scaling-business-strategies/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
