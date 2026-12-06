import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CapitalGainsTaxClient';

export const metadata: Metadata = {
  title: "Capital Gains Tax",
  description: "Capital Gains = Profit from selling assets (shares, property, gold). LTCG = Long-term (held more than 1 year for equity, more than 3 years for debt/gold).",
  alternates: {
    canonical: 'https://moneycal.in/learn/taxation/capital-gains-tax/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
