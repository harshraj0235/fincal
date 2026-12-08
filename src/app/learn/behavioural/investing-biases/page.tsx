import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InvestingBiasesClient';

export const metadata: Metadata = {
  title: 'Investing Biases',
  description: "Explore Investing Biases on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/behavioural/investing-biases/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
