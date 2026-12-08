import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ExcelToolDetailClient';

export const metadata: Metadata = {
  title: 'Excel Tool Detail',
  description: "Explore Excel Tool Detail on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/excel-tool-detail/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
