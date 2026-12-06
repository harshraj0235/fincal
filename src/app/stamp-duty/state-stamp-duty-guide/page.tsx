import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StateStampDutyGuideClient';

export const metadata: Metadata = {
  title: "Stamp Duty Guide —",
  description: "This guide explains typical stamp duty ranges, registration charges, and local municipal cess applicable in Stamp Duty Guide — .",
  alternates: {
    canonical: 'https://moneycal.in/stamp-duty/state-stamp-duty-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
