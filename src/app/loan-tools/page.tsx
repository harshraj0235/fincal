import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import ToolsSeoSection from '@/components/ToolsSeoSection';
import { Metadata } from 'next';
import ClientComponent from './LoanToolsHubClient';

export const metadata: Metadata = {
  title: 'Loan Tools 2027: EMI Calculator Home Car Personal Hindi',
  description: 'Home, car, personal loan EMI calculator Hindi me. 25 lakh loan ki EMI kitni, prepayment se kitna bachega.',
  alternates: { canonical: 'https://moneycal.in/loan-tools/' },
  openGraph: { title: 'Loan Tools 2027: EMI Calculator Home Car Personal Hindi', description: 'Home, car, personal loan EMI calculator Hindi me. 25 lakh loan ki EMI kitni, prepayment se kitna bachega.', url: 'https://moneycal.in/loan-tools/', type: 'website' }
};

export default function HubPage() {
  return (<><div><ClientComponent /></div><ToolsSeoSection section="loan-tools" /><SectionIndexLinks section="loan-tools" title="Saare Loan Tools" /></>);
}
