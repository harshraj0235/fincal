import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PersonalFinanceManagementClient';

export const metadata: Metadata = {
  title: "Personal Finance Management",
  description: "Master your personal finances with our comprehensive collection of tools, calculators, and expert guides.",
  alternates: {
    canonical: 'https://moneycal.in/personal-finance-management/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
