import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import { Metadata } from 'next';
import InvoiceGeneratorBusinessClient from './InvoiceGeneratorBusinessClient';

export const metadata: Metadata = {
  title: 'Invoice Generator Business',
  description: 'Create professional business invoices instantly.',
  alternates: {
    canonical: 'https://moneycal.in/invoice-generator-business/'
  }
};

export default function Page() {
  return (<><div><InvoiceGeneratorBusinessClient /></div><SectionIndexLinks section="invoice-generator-business" title="Saare Invoice Tools" /></>);
}
