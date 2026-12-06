import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CustomFestivalReminderClient';

export const metadata: Metadata = {
  title: "Custom Festival Reminder",
  description: "Create Personalized Alerts for All Your Celebrations - Never Miss a Festival Again!",
  alternates: {
    canonical: 'https://moneycal.in/festival/custom-festival-reminder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
