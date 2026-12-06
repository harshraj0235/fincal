import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DiwaliDateFinderClient';

export const metadata: Metadata = {
  title: "Diwali Date Finder 2026",
  description: "Find exact Diwali date, Kartik Amavasya tithi, Lakshmi Puja muhurat & auspicious timings for your city.",
  alternates: {
    canonical: 'https://moneycal.in/festival/diwali-date-finder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
