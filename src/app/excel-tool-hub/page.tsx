import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ExcelToolHubClient';

export const metadata: Metadata = {
  title: 'Excel Tool Hub',
  description: "Explore Excel Tool Hub on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/excel-tool-hub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
