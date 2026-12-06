import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TaxPlanningStrategiesClient';

export const metadata: Metadata = {
  title: "Tax Planning Strategies",
  description: "Tax planning strategies India 2025 में आप कानूनी तरीकों से साल में ₹1 लाख से ज्यादा टैक्स बचा सकते हैं। कर योजना (tax planning) और कर चोरी (tax evasion)…",
  alternates: {
    canonical: 'https://moneycal.in/learn/taxation/tax-planning-strategies/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
