import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PersonalFinanceDashboardClient';

export const metadata: Metadata = {
  title: "Personal Finance Dashboard",
  description: "Comprehensive financial dashboard with Google Sheets integration. Track your income, expenses, investments, and net worth with real-time analytics.",
  alternates: {
    canonical: 'https://moneycal.in/tools/personal-finance-dashboard/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
