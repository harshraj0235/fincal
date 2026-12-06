import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InvoiceItemLibraryClient';

export const metadata: Metadata = {
  title: "Invoice Item Library",
  description: "Manage your invoice items with auto-complete functionality. Create, organize, and reuse invoice items with smart suggestions and categorization for…",
  alternates: {
    canonical: 'https://moneycal.in/invoicing-tools/invoice-item-library/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
