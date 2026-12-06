import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DussehraDatesClient';

export const metadata: Metadata = {
  title: "Dussehra 2026 Date & Muhurat",
  description: "Find exact Vijayadashami date, Ravan Dahan muhurat & Vijay Muhurat timing for Delhi! Complete 10-day Navratri to Dussehra celebration guide.",
  alternates: {
    canonical: 'https://moneycal.in/festival/dussehra-dates/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
