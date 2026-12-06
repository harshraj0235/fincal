import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EVLoanSubsidyClient';

export const metadata: Metadata = {
  title: "EV Loan & Government Subsidy | इलेक्ट्रिक वाहन लोन",
  description: "Save up to ₹3.5 lakh with FAME-III subsidy + lower interest rates on electric vehicles",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/evloan-subsidy/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
