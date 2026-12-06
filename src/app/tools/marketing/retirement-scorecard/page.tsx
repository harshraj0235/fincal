import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RetirementScorecardClient';

export const metadata: Metadata = {
  title: "Retirement Readiness",
  description: "Growth Strategy: Retirement Planning is the most under-served niche in Indian finance. Use this visual to highlight the Inflation Reality and attract…",
  alternates: {
    canonical: 'https://moneycal.in/tools/marketing/retirement-scorecard/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
