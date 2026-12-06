import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SalarySlipBatchToYearlyReportClient';

export const metadata: Metadata = {
  title: "Salary Slip PDF Batch → Consolidated Yearly Report",
  description: "Drag and drop monthly slips to generate a year’s Excel workbook with per-month sheets and a summary.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/salary-slip-batch-to-yearly-report/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
