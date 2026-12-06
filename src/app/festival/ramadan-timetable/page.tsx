import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RamadanTimetableClient';

export const metadata: Metadata = {
  title: "Ramadan 2026 Timetable",
  description: "Accurate prayer times with multiple calculation methods. Download full month calendar, compare methods & plan your Ramadan worship.",
  alternates: {
    canonical: 'https://moneycal.in/festival/ramadan-timetable/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
