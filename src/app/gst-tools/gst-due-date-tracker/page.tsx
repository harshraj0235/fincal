import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTDueDateTrackerClient';

export const metadata: Metadata = {
  title: "GST Return Filing Due Date Tracker",
  description: "Select filing type and turnover to see the next due date and schedule.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-due-date-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
