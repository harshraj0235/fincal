import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import { Metadata } from 'next';
import ClientComponent from './CorporateFinanceClient';

export const metadata: Metadata = {
  title: 'CORPORATE FINANCE',
  description: 'Explore the best financial tools and calculators for corporate finance in India.',
  alternates: {
    canonical: 'https://moneycal.in/corporate-finance/'
  }
};

export default function HubPage() {
  return (<><div><ClientComponent /></div><SectionIndexLinks section="corporate-finance" title="Saare Corporate Finance Tools" /></>);
}
