import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ReligiousTraditionalToolsClient';

export const metadata: Metadata = {
  title: "Religious & Traditional Tools",
  description: "Complete puja vidhi guides, mantra & aarti library, vrat calculator, temple finder, and 50+ Hindu religious tools for authentic festival celebrations and…",
  alternates: {
    canonical: 'https://moneycal.in/religious-traditional-tools/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
