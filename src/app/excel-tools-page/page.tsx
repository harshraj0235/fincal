import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ExcelToolsPageClient';

export const metadata: Metadata = {
  title: "100+ Free Excel Tools",
  description: "Build, customize, and download Excel sheets for every need. SEO-optimized, device-friendly, and easy for everyone!",
  alternates: {
    canonical: 'https://moneycal.in/excel-tools-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
