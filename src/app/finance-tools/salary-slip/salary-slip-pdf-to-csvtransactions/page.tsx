import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SalarySlipPdfToCSVTransactionsClient';

export const metadata: Metadata = {
  title: 'Salary Slip Pdf To CSVTransactions',
  description: "Explore Salary Slip Pdf To CSVTransactions on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/salary-slip-pdf-to-csvtransactions/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
