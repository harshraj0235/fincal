import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SalarySlipAndForm16ToExcelClient';

export const metadata: Metadata = {
  title: "Salary Slip + Form 16 Combined PDF → Excel",
  description: "Create a single workbook with separate sheets for Salary Slip and Form 16 extraction.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/form16/salary-slip-and-form16to-excel/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
