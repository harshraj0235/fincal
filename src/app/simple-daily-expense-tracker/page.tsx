import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SimpleDailyExpenseTrackerClient';

export const metadata: Metadata = {
  title: "Daily Expense Tracker",
  description: "Track your daily expenses, categorize spending, and analyze your financial patterns. Free online tool to help you manage your personal finances…",
  alternates: {
    canonical: 'https://moneycal.in/simple-daily-expense-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
