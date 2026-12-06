import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTRateImpactAnalyzerClient';

export const metadata: Metadata = {
  title: "GST Rate Impact Analyzer",
  description: "This tool helps businesses simulate what happens when GST rate changes from one slab to another.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-rate-impact-analyzer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
