import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import ToolsSeoSection from '@/components/ToolsSeoSection';
import { Metadata } from 'next';
import ClientComponent from './InsuranceToolsClient';

export const metadata: Metadata = {
  title: 'Insurance Tools 2027: Term Health Cover Calculator',
  description: 'Term insurance kitna lein, health cover kitna rakhein, premium hisaab free Hindi me. Income ka 15-20 guna cover.',
  alternates: { canonical: 'https://moneycal.in/insurance-tools/' },
  openGraph: { title: 'Insurance Tools 2027: Term Health Cover Calculator', description: 'Term insurance kitna lein, health cover kitna rakhein, premium hisaab free Hindi me. Income ka 15-20 guna cover.', url: 'https://moneycal.in/insurance-tools/', type: 'website' }
};

export default function HubPage() {
  return (<><div><ClientComponent /></div><ToolsSeoSection section="insurance-tools" /><SectionIndexLinks section="insurance-tools" title="Saare Insurance Tools" /></>);
}
