import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HSNSACFinderPageClient';

export const metadata: Metadata = {
  title: "GST HSN & SAC Code Finder -2026 Free Online Search Tool with 1000+ Codes",
  description: "Instantly find correct HSN codes for goods and SAC codes for services. Complete database with GST rates, descriptions, examples, and filing guidance.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/hsn-sac-finder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
