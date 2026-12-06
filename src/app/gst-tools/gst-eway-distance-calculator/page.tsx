import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTEWayDistanceCalculatorClient';

export const metadata: Metadata = {
  title: "E-Way Bill Distance & Validity",
  description: "Select source and destination PIN codes to estimate distance and the e-way bill validity days. Toggle ODC if applicable.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-eway-distance-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
