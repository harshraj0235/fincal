import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MultipleBankStatementsToConsolidatedExcelClient';

export const metadata: Metadata = {
  title: "Multiple Bank Statements → Consolidated Excel",
  description: "Batch process statements to create a single workbook with all transactions and source filenames.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/bank-statement/multiple-bank-statements-to-consolidated-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
