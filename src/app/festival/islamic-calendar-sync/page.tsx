import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './IslamicCalendarSyncClient';

export const metadata: Metadata = {
  title: "Islamic Calendar Sync",
  description: "Convert between Islamic Hijri and Gregorian calendars instantly. Download full year calendar with Ramadan, Eid, Hajj & all major Islamic events.",
  alternates: {
    canonical: 'https://moneycal.in/festival/islamic-calendar-sync/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
