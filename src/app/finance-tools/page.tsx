import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import ToolsSeoSection from '@/components/ToolsSeoSection';
import { Metadata } from 'next';
import ClientComponent from './FinanceToolsClient';

export const metadata: Metadata = {
  title: 'Finance Tools 2027: SIP FD PPF Calculator Hindi',
  description: 'SIP, FD, PPF, lumpsum calculator free Hindi me. 5000 SIP 10 saal me kitna banega, bina login hisaab karein.',
  alternates: { canonical: 'https://moneycal.in/finance-tools/' },
  openGraph: { title: 'Finance Tools 2027: SIP FD PPF Calculator Hindi', description: 'SIP, FD, PPF, lumpsum calculator free Hindi me. 5000 SIP 10 saal me kitna banega, bina login hisaab karein.', url: 'https://moneycal.in/finance-tools/', type: 'website' }
};

export default function HubPage() {
  return (<><div><ClientComponent /></div><ToolsSeoSection section="finance-tools" /><SectionIndexLinks section="finance-tools" title="Saare Finance Tools" /></>);
}
