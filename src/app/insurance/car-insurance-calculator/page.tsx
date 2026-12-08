import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CarInsuranceCalculatorClient';

export const metadata: Metadata = {
  title: 'Car Insurance Calculator',
  description: "Explore Car Insurance Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/car-insurance-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
