import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CreditCardStatementPdfToExcelClient';

export const metadata: Metadata = {
  title: "Credit Card Statement PDF → Excel (Expenses)",
  description: "Turn your card statement into an expense spreadsheet with basic auto-categorization.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/bank-statement/credit-card-statement-pdf-to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
