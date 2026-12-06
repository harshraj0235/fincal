import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MahaShivratriDurationClient';

export const metadata: Metadata = {
  title: "Maha Shivratri 2026 Night Duration",
  description: "Find exact night duration & 4 prahar timings for Maha Shivratri 2026 in Delhi! Complete sunset-to-sunrise puja guide for all-night Shiva worship.",
  alternates: {
    canonical: 'https://moneycal.in/festival/maha-shivratri-duration/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
