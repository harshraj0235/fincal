import React from 'react';
import SectionIndexLinks from '@/components/SectionIndexLinks';
import { Metadata } from 'next';
import ClientComponent from './GoldToolsClient';

export const metadata: Metadata = {
  title: 'Gold & Silver Tools',
  description: 'Track live gold rates, purity, and plan your precious metal investments.',
  alternates: {
    canonical: 'https://moneycal.in/gold-tools/'
  }
};

export default function HubPage() {
  return (<><div><ClientComponent /></div><SectionIndexLinks section="gold-tools" title="Saare Gold Tools" /></>);
}
