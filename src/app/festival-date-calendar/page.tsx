import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FestivalDateCalendarClient';

export const metadata: Metadata = {
  title: "Festival Date & Calendar Tools",
  description: "Find exact dates for all Indian festivals including Diwali 2025, Holi 2026, Karwa Chauth moonrise time, Eid dates, and more.",
  alternates: {
    canonical: 'https://moneycal.in/festival-date-calendar/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
