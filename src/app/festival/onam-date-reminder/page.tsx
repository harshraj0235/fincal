import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './OnamDateReminderClient';

export const metadata: Metadata = {
  title: 'Onam Date Reminder',
  description: "Explore Onam Date Reminder on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/festival/onam-date-reminder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
