import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BhaiDoojDateFinderClient';

export const metadata: Metadata = {
  title: "Bhai Dooj 2026 Date",
  description: "Find exact Bhai Dooj date, tikka muhurat & auspicious timing for brother-sister celebration!",
  alternates: {
    canonical: 'https://moneycal.in/festival/bhai-dooj-date-finder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
