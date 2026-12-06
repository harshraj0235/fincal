import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StartupFundingGuideClient';

export const metadata: Metadata = {
  title: "Startup Funding Guide",
  description: "Bootstrapping = Self-funding using savings/revenue. No external investors. Pros: 100% ownership, full control, no investor pressure.",
  alternates: {
    canonical: 'https://moneycal.in/learn/business/startup-funding-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
