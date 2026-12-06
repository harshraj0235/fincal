import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTHSNSACFinderClient';

export const metadata: Metadata = {
  title: "GST HSN/SAC Code Finder",
  description: "Search HSN/SAC codes and indicative GST rates. Data is sample; integrate API or dataset for production.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-hsn-sac-finder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
