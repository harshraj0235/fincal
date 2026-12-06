import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BankStatementPdfToExcelClient';

export const metadata: Metadata = {
  title: "Bank Statement PDF → Excel Converter",
  description: "Extract transactions from bank statement PDFs into a clean, analysis‑ready Excel. Private, fast, and mobile‑friendly.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/bank-statement/bank-statement-pdf-to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
