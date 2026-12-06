import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTR3BDeadlineCalculatorPageClient';

export const metadata: Metadata = {
  title: "GSTR-3B Deadline Calculator",
  description: "Calculate GSTR-3B filing deadlines with penalty and interest for late filing. Supports both monthly and QRMP scheme taxpayers. Updated for 2025.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-r3b-deadline-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
