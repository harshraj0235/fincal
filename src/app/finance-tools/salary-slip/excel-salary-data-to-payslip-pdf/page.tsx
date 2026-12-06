import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ExcelSalaryDataToPayslipPdfClient';

export const metadata: Metadata = {
  title: "Excel Salary Data → PDF Payslip Generator",
  description: "Each Excel row becomes a standardized payslip page with earnings and deductions.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/salary-slip/excel-salary-data-to-payslip-pdf/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
