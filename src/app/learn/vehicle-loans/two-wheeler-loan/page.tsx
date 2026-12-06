import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TwoWheelerLoanClient';

export const metadata: Metadata = {
  title: "Two Wheeler Loan India | बाइक लोन गाइड",
  description: "Complete guide to bike and scooter loans: interest rates, eligibility, EMI, documents, instant approval",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/two-wheeler-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
