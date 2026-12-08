import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TravelInsuranceSelectorClient';

export const metadata: Metadata = {
  title: 'Travel Insurance Selector',
  description: "Explore Travel Insurance Selector on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/travel-insurance-selector/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
