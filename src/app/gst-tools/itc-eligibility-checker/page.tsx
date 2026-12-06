import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ITCEligibilityCheckerPageClient';

export const metadata: Metadata = {
  title: "ITC Eligibility Checker",
  description: "Check if you can claim Input Tax Credit (ITC) on your purchases. Comprehensive validation based on GST laws and regulations.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/itc-eligibility-checker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
