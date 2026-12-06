import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTITCReconciliationClient';

export const metadata: Metadata = {
  title: "GST ITC Reconciliation",
  description: "Reconcile your purchase ITC with GSTR-2B data. Paste CSVs below with columns: invoiceNo, gstin, taxableValue, taxRate, taxAmount.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-itc-reconciliation/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
