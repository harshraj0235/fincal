import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CompositionSchemeCheckerPageClient';

export const metadata: Metadata = {
  title: "Composition Scheme Eligibility Checker",
  description: "Check if you're eligible for GST Composition Scheme. Calculate tax savings and understand benefits & limitations.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/composition-scheme-checker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
