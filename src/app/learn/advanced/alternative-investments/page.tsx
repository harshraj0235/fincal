import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AlternativeInvestmentsClient';

export const metadata: Metadata = {
  title: "Alternative Investments",
  description: "AIF = Pooled investment for HNI/institutions. 3 categories: (1) Category I: Startups, social ventures, infrastructure (low risk, govt incentives), (2)…",
  alternates: {
    canonical: 'https://moneycal.in/learn/advanced/alternative-investments/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
