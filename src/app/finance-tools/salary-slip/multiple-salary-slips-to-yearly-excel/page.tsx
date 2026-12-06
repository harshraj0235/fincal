import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MultipleSalarySlipsToYearlyExcelClient';

export const metadata: Metadata = {
  title: "Multiple Salary Slips → Yearly Excel",
  description: "Fast, private, and mobile-friendly. Merge monthly payslips into a clean yearly workbook.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/multiple-salary-slips-to-yearly-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
