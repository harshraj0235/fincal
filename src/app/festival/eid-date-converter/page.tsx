import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EidDateConverterClient';

export const metadata: Metadata = {
  title: "Eid Date Converter 2026",
  description: "Find exact Eid-ul-Fitr & Eid-ul-Adha dates in Delhi. Convert Hijri (Islamic) calendar to Gregorian with prayer timings, moon sighting info & Ramadan dates.",
  alternates: {
    canonical: 'https://moneycal.in/festival/eid-date-converter/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
