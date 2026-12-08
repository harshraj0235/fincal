import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TimeZoneConverterClient';

export const metadata: Metadata = {
  title: 'Time Zone Converter',
  description: "Explore Time Zone Converter on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/time-zone-converter/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
