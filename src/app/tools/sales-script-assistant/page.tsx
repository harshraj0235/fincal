import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SalesScriptAssistantClient';

export const metadata: Metadata = {
  title: 'Sales Script Assistant',
  description: "Explore Sales Script Assistant on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/sales-script-assistant/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
