import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PublicHolidayFinderClient';

export const metadata: Metadata = {
  title: "Public Holiday Finder - All Indian States",
  description: "Complete State-wise Public, Bank & Regional Holiday Calendar for India | Find Government & Bank Closure Dates",
  alternates: {
    canonical: 'https://moneycal.in/festival/public-holiday-finder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
