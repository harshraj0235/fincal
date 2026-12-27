import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import { Metadata } from 'next';
import ClientComponent from './LoanToolsHubClient';

export const metadata: Metadata = {
  title: 'Loan & EMI Calculators',
  description: 'Plan your home, personal, and car loans effectively with amortization charts and prepayment strategies.',
  alternates: {
    canonical: 'https://moneycal.in/loan-tools/'
  }
};

export default function HubPage() {
  return (<><div><ClientComponent /></div><SectionIndexLinks section="loan-tools" title="Saare Loan Tools" /></>);
}
