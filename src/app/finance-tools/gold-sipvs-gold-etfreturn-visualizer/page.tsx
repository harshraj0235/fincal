import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GoldSIPVsGoldETFReturnVisualizerClient';

export const metadata: Metadata = {
  title: "Gold SIP vs Gold ETF Return Visualizer",
  description: "Compare Gold SIP and Gold ETF investment strategies. Analyze returns, expense ratios, and choose the optimal gold investment approach for your financial…",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/gold-sipvs-gold-etfreturn-visualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
