import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ExcelToolsPageClient';
import ToolsSeoSection from '@/components/ToolsSeoSection';

export const metadata: Metadata = {
  title: 'Excel Tools 2027: Free Budget EMI Invoice Sheet Hindi',
  description: 'Free Excel budget tracker, EMI sheet, salary slip, GST invoice template download Hindi me, bina login.',
  alternates: { canonical: 'https://moneycal.in/excel-tools-page/' },
  openGraph: { title: 'Excel Tools 2027: Free Budget EMI Invoice Sheet Hindi', description: 'Free Excel budget tracker, EMI sheet, salary slip, GST invoice template download Hindi me, bina login.', url: 'https://moneycal.in/excel-tools-page/', type: 'website' }
};

export default function Page() {
  return (<><ClientComponent /><ToolsSeoSection section="excel-tools-page" /></>);
}
