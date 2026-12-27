import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import { Metadata } from 'next';
import ToolsHubClient from './ToolsHubClient';

export const metadata: Metadata = {
  title: '200+ Free Financial Tools & Calculators',
  description: 'Free financial calculators for India: SIP, EMI, income tax, PPF, NPS, GST and more.',
  alternates: {
    canonical: 'https://moneycal.in/tools/'
  }
};

export default function ToolsHubPage() {
  return (<><div><ToolsHubClient /></div><SectionIndexLinks section="tools" title="Saare Tools" /></>);
}
