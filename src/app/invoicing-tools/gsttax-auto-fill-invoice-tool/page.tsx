import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTTaxAutoFillInvoiceToolClient';

export const metadata: Metadata = {
  title: 'GSTTax Auto Fill Invoice Tool',
  description: "Explore GSTTax Auto Fill Invoice Tool on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/invoicing-tools/gsttax-auto-fill-invoice-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
