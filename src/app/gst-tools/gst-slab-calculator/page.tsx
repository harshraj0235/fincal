import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTSlabCalculatorPageClient';

export const metadata: Metadata = {
  title: 'GSTSlab Calculator Page',
  description: "Explore GSTSlab Calculator Page on MoneyCal, India's most comprehensive financial tools and calculators platform.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-slab-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
