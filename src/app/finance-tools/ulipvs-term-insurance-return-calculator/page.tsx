import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ULIPVsTermInsuranceReturnCalculatorClient';

export const metadata: Metadata = {
  title: 'ULIPVs Term Insurance Return Calculator',
  description: "Explore ULIPVs Term Insurance Return Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/ulipvs-term-insurance-return-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
