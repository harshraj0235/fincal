import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ExcelToolPostClient';

export const metadata: Metadata = {
  title: 'Excel Tool Post',
  description: "Explore Excel Tool Post on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/excel-tool-post/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
