import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './UnderstandingCollateralClient';

export const metadata: Metadata = {
  title: "Understanding Collateral in Loans",
  description: "Collateral (जमानत/सुरक्षा) is an asset (property, vehicle, gold, etc.) that you pledge to the lender as security.",
  alternates: {
    canonical: 'https://moneycal.in/learn/loans/understanding-collateral/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
