import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ExcelToolBuilderClient';

export const metadata: Metadata = {
  title: "Excel Tool Builder",
  description: "Anyone can create a custom Excel sheet in minutes. No coding required. SEO optimized, mobile-friendly, and easy to use for all ages!",
  alternates: {
    canonical: 'https://moneycal.in/excel-tool-builder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
