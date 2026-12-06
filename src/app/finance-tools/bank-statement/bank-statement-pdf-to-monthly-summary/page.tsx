import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BankStatementPdfToMonthlySummaryClient';

export const metadata: Metadata = {
  title: "Bank Statement PDF → Monthly Summary Excel",
  description: "Export all transactions and an automatic monthly summary in a single workbook.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/bank-statement/bank-statement-pdf-to-monthly-summary/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
