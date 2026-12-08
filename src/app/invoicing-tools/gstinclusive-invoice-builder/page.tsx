import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTInclusiveInvoiceBuilderClient';

export const metadata: Metadata = {
  title: 'GSTInclusive Invoice Builder',
  description: "Explore GSTInclusive Invoice Builder on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/invoicing-tools/gstinclusive-invoice-builder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
