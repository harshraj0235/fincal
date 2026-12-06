import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './Gstr1DeadlineCalculatorPageClient';

export const metadata: Metadata = {
  title: "GSTR-1 Deadline Calculator India - GST Return Filing Date, Penalty, Interest Calculator",
  description: "Calculate your GSTR-1 filing deadline, penalties, and interest charges. Stay compliant with GST return filing requirements for 2025.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gstr-1-deadline-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
