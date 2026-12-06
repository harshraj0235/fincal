import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AdvanceTaxGuideClient';

export const metadata: Metadata = {
  title: "Advance Tax Guide",
  description: "Advance tax = Paying tax in installments during the year (not lump sum at year-end). Who: If tax liability after TDS exceeds ₹10,000.",
  alternates: {
    canonical: 'https://moneycal.in/learn/taxation/advance-tax-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
