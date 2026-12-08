import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTToolPlaceholderClient';

export const metadata: Metadata = {
  title: 'GSTTool Placeholder',
  description: "Explore GSTTool Placeholder on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-tool-placeholder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
