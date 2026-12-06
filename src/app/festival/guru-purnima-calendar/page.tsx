import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GuruPurnimaCalendarClient';

export const metadata: Metadata = {
  title: "Guru Purnima 2026 Calendar",
  description: "Find exact Guru Purnima date & Purnima tithi timings for Delhi! Complete guide to honor your gurus with puja muhurat, fasting, and spiritual observances.",
  alternates: {
    canonical: 'https://moneycal.in/festival/guru-purnima-calendar/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
