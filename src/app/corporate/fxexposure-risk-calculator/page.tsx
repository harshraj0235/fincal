import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FXExposureRiskCalculatorClient';

export const metadata: Metadata = {
  title: 'FXExposure Risk Calculator',
  description: "Explore FXExposure Risk Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/corporate/fxexposure-risk-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
