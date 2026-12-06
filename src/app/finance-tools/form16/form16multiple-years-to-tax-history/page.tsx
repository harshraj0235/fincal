import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './Form16MultipleYearsToTaxHistoryClient';

export const metadata: Metadata = {
  title: "Form 16 Multiple Years PDF → Tax History Excel",
  description: "Build a consolidated view of gross salary, deductions, income from salary, tax and TDS across years.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/form16/form16multiple-years-to-tax-history/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
