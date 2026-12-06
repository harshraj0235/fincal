import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RealVsNominalReturnCalculatorClient';

export const metadata: Metadata = {
  title: "Real vs Nominal Return Calculator",
  description: "Calculate real vs nominal returns with inflation adjustment. Understand how inflation affects your investment purchasing power.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/real-vs-nominal-return-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
