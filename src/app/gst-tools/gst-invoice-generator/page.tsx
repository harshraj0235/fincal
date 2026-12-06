import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTInvoiceGeneratorClient';

export const metadata: Metadata = {
  title: "GST Invoice Generator",
  description: "Enter seller/buyer details, add items, and generate a compliant GST invoice with CGST/SGST/IGST. Export to PDF in one click.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-invoice-generator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
