import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PortfolioDashboardClient';

export const metadata: Metadata = {
  title: 'Portfolio Dashboard',
  description: "Explore Portfolio Dashboard on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/insurance/portfolio-dashboard/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
