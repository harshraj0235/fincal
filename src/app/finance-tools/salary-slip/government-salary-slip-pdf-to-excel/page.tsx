import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GovernmentSalarySlipPdfToExcelClient';

export const metadata: Metadata = {
  title: "Government Employee Salary Slip → Excel/CSV",
  description: "Fast, private converter tailored for India government payslips. Detects Basic, DA, HRA, TA, NPS/GPF, deductions and exports clean spreadsheets.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/government-salary-slip-pdf-to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
