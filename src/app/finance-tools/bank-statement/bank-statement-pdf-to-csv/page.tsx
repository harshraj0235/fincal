import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BankStatementPdfToCSVClient';

export const metadata: Metadata = {
  title: "Bank Statement PDF to CSV Converter (Free & Instant)",
  description: "Convert PDF bank statements from any bank to CSV instantly. Free, no login required.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/bank-statement/bank-statement-pdf-to-csv/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
