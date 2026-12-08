import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MASynergyEstimatorClient';

export const metadata: Metadata = {
  title: 'MASynergy Estimator',
  description: "Explore MASynergy Estimator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/corporate/masynergy-estimator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
