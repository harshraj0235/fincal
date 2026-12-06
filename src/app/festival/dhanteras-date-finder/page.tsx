import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DhanterasDateFinderClient';

export const metadata: Metadata = {
  title: "Dhanteras 2026 Date Finder",
  description: "Find exact Dhanteras date, best gold purchase muhurat & silver buying shubh timing for wealth & prosperity!",
  alternates: {
    canonical: 'https://moneycal.in/festival/dhanteras-date-finder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
