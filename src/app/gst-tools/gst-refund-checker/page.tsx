import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTRefundCheckerPageClient';

export const metadata: Metadata = {
  title: "GST Refund Eligibility Checker",
  description: "Check if you're eligible for GST refund. Estimate refund amount and processing time. Supports export refunds, accumulated ITC, and excess payment claims.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-refund-checker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
