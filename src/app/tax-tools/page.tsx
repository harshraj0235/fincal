import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import ToolsSeoSection from '@/components/ToolsSeoSection';
import { Metadata } from 'next';
import ClientComponent from './TaxToolsHubClient';

export const metadata: Metadata = {
  title: 'Tax Tools 2027: Income Tax HRA TDS Calculator Hindi',
  description: 'FY 2026-27 income tax purani nayi regime, HRA, 80C, TDS calculator free Hindi me. 12 lakh tak tax hisaab.',
  alternates: { canonical: 'https://moneycal.in/tax-tools/' },
  openGraph: { title: 'Tax Tools 2027: Income Tax HRA TDS Calculator Hindi', description: 'FY 2026-27 income tax purani nayi regime, HRA, 80C, TDS calculator free Hindi me. 12 lakh tak tax hisaab.', url: 'https://moneycal.in/tax-tools/', type: 'website' }
};

export default function HubPage() {
  return (<><div><ClientComponent /></div><ToolsSeoSection section="tax-tools" /><SectionIndexLinks section="tax-tools" title="Saare Tax Tools" /></>);
}
