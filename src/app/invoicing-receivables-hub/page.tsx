import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InvoicingReceivablesHubClient';

export const metadata: Metadata = {
  title: "Invoicing & Receivables Tools Hub",
  description: "Professional invoicing and receivables management tools for businesses. Generate invoices, track payments, analyze cash flow, and optimize your…",
  alternates: {
    canonical: 'https://moneycal.in/invoicing-receivables-hub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
