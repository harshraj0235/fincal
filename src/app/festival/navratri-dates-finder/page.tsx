import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NavratriDatesFinderClient';

export const metadata: Metadata = {
  title: "Navratri 2026 Dates & Color Calendar",
  description: "Find exact start & end dates, 9-day color calendar, Ghatasthapana muhurat for both Chaitra & Sharad Navratri!",
  alternates: {
    canonical: 'https://moneycal.in/festival/navratri-dates-finder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
