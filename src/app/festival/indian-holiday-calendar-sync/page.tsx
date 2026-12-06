import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './IndianHolidayCalendarSyncClient';

export const metadata: Metadata = {
  title: "Indian Holiday Calendar Sync",
  description: "Sync All 38+ Indian Festivals to Google Calendar, Outlook & Apple Calendar in One Click",
  alternates: {
    canonical: 'https://moneycal.in/festival/indian-holiday-calendar-sync/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
