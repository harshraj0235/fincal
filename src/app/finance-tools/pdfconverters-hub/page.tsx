import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PDFConvertersHubClient';

export const metadata: Metadata = {
  title: "Global Standard PDF Converters Built for Financial Security.",
  description: "MoneyCal isn't just another PDF tool. We are the architects of \"Local-first\" financial processing.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/pdfconverters-hub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
