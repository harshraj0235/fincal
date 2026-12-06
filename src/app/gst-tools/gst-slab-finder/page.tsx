import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTSlabFinderClient';

export const metadata: Metadata = {
  title: "GST Slab Finder",
  description: "Search for your product/service and get the indicative GST slab. You can override the rate if you already know it.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-slab-finder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
