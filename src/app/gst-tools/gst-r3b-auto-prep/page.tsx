import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTR3BAutoPrepClient';

export const metadata: Metadata = {
  title: 'GSTR3BAuto Prep',
  description: "Explore GSTR3BAuto Prep on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-r3b-auto-prep/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
