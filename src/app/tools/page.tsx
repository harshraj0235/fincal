import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import { Metadata } from 'next';
import ToolsHubClient from './ToolsHubClient';
import { CALCULATOR_COUNT_LABEL } from '@/lib/siteFacts';

export const metadata: Metadata = {
  title: `${CALCULATOR_COUNT_LABEL} Free Financial Tools & Calculators`,
  description: 'Free financial calculators for India: SIP, EMI, income tax, PPF, NPS, GST and more.',
  alternates: {
    canonical: 'https://moneycal.in/tools/'
  }
};

export default function ToolsHubPage() {
  return (<><div><ToolsHubClient /></div><SectionIndexLinks section="tools" title="Saare Tools" /></>);
}
