import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InvestingToolsHubClient';

export const metadata: Metadata = {
  title: "50+ Investing Tools",
  description: "Complete investment analysis and portfolio management suite. From SIP planning to stock valuation, mutual fund analysis to retirement planning …",
  alternates: {
    canonical: 'https://moneycal.in/investing-tools-hub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
