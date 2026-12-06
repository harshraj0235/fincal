import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SalarySlipPdfToExcelClient';

export const metadata: Metadata = {
  title: "Salary Slip PDF to Excel Converter",
  description: "Drop your salary slip PDF below. Processing is instant, private, and happens in your browser. Export a clean Excel file in one click.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/salary-slip-pdf-to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
