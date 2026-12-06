import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './OldSalarySlipToNewExcelClient';

export const metadata: Metadata = {
  title: "Old Salary Slip → New Excel Format",
  description: "Upload older-format payslips to map fields into a standardized Excel template for clean analytics and reporting.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/old-salary-slip-to-new-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
