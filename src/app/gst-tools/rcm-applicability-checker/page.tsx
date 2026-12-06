import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RCMApplicabilityCheckerPageClient';

export const metadata: Metadata = {
  title: "RCM Applicability Checker",
  description: "Check if Reverse Charge Mechanism (RCM) applies to your transaction. Understand your GST liability and compliance requirements.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/rcm-applicability-checker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
