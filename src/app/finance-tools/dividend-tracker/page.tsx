import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DividendTrackerClient';

export const metadata: Metadata = {
  title: "Dividend Tracker",
  description: "Track your dividend income and analyze dividend stock performance. Monitor dividend yields, income streams, and total returns.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/dividend-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
