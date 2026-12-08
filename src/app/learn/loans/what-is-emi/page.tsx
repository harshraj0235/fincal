import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WhatIsEMIClient';

export const metadata: Metadata = {
  title: 'What Is EMI',
  description: "Explore What Is EMI on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/what-is-emi/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
