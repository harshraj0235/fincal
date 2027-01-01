import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import ToolsSeoSection from '@/components/ToolsSeoSection';
import { Metadata } from 'next';
import ClientComponent from './BankToolsClient';

export const metadata: Metadata = {
  title: 'Bank Tools 2027: FD RD IFSC Bank Holiday Hindi me',
  description: 'FD RD calculator, IFSC finder, bank holiday, cheque charge tools free Hindi me. 1 lakh FD 5 saal me kitna.',
  alternates: { canonical: 'https://moneycal.in/bank-tools/' },
  openGraph: { title: 'Bank Tools 2027: FD RD IFSC Bank Holiday Hindi me', description: 'FD RD calculator, IFSC finder, bank holiday, cheque charge tools free Hindi me. 1 lakh FD 5 saal me kitna.', url: 'https://moneycal.in/bank-tools/', type: 'website' }
};

export default function HubPage() {
  return (<><div><ClientComponent /></div><ToolsSeoSection section="bank-tools" /><SectionIndexLinks section="bank-tools" title="Saare Bank Tools" /></>);
}
