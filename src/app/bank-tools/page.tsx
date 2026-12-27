import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import { Metadata } from 'next';
import ClientComponent from './BankToolsClient';

export const metadata: Metadata = {
  title: 'Bank Tools',
  description: "Explore Bank Tools on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/bank-tools/'
  }
};

export default function Page() {
  return (<><div><ClientComponent /></div><SectionIndexLinks section="bank-tools" title="Saare Bank Tools" /></>);
}
