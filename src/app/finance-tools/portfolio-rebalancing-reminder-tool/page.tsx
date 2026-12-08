import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PortfolioRebalancingReminderToolClient';

export const metadata: Metadata = {
  title: 'Portfolio Rebalancing Reminder Tool',
  description: "Explore Portfolio Rebalancing Reminder Tool on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/portfolio-rebalancing-reminder-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
