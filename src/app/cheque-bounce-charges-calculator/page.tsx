import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ChequeBounceChargesCalculatorClient';

export const metadata: Metadata = {
  title: 'Cheque Bounce Charges Calculator',
  description: "Explore Cheque Bounce Charges Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/cheque-bounce-charges-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
