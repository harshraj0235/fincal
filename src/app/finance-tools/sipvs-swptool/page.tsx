import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPVsSWPToolClient';

export const metadata: Metadata = {
  title: 'SIPVs SWPTool',
  description: "Explore SIPVs SWPTool on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/sipvs-swptool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
