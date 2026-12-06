import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTTurnoverTrackerClient';

export const metadata: Metadata = {
  title: "GST Annual Turnover Tracker",
  description: "Enter monthly sales to compute your annual turnover and check whether GST registration is required.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-turnover-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
