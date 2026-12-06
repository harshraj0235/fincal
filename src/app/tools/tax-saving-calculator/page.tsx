import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TaxSavingCalculatorClient';

export const metadata: Metadata = {
  title: "Tax Saving Investment Calculator",
  description: "Maximize your tax savings with strategic investments in ELSS, PPF, NPS, and insurance. Get personalized recommendations to reduce your tax liability.",
  alternates: {
    canonical: 'https://moneycal.in/tools/tax-saving-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
