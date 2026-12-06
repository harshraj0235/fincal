import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ExpenseTrackerClient';

export const metadata: Metadata = {
  title: "Expense Tracker",
  description: "Track your daily expenses and income with comprehensive analysis, spending insights, and financial health monitoring.",
  alternates: {
    canonical: 'https://moneycal.in/tools/expense-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
