import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTEInvoiceQRValidatorClient';

export const metadata: Metadata = {
  title: "GST E-Invoice QR Validator",
  description: "Paste your QR payload JSON from the e-invoice into the input below to validate required fields.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-e-invoice-qrvalidator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
