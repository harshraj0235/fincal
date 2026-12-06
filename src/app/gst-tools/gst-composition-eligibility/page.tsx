import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTCompositionEligibilityClient';

export const metadata: Metadata = {
  title: "GST Composition Eligibility Checker",
  description: "Instantly check if your business is eligible for the GST Composition Scheme based on turnover, business type, and supply conditions.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-composition-eligibility/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
