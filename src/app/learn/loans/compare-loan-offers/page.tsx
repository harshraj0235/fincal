import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CompareLoanOffersClient';

export const metadata: Metadata = {
  title: 'Compare Loan Offers',
  description: "Explore Compare Loan Offers on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/compare-loan-offers/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
