import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ExcelToolClient';

export const metadata: Metadata = {
  title: "Excel Tools & Templates Hub",
  description: "Trending on Google Discover: Excel is making a huge comeback for Indian personal finance in 2024!",
  alternates: {
    canonical: 'https://moneycal.in/excel-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
