import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ShubhMuhuratReminderClient';

export const metadata: Metadata = {
  title: "Shubh Muhurat Reminder Bot 2026",
  description: "Never miss an auspicious moment! Get personalized reminders for weddings, business openings, housewarming, and all important life events.",
  alternates: {
    canonical: 'https://moneycal.in/festival/shubh-muhurat-reminder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
