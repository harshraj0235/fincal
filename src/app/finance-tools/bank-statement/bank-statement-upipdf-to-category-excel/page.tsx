import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BankStatementUPIPdfToCategoryExcelClient';

export const metadata: Metadata = {
  title: "UPI / Statement PDF → Category-wise Excel",
  description: "Auto-tag UPI and other modes into categories and export Excel with a CategorySummary sheet.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/bank-statement/bank-statement-upipdf-to-category-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
