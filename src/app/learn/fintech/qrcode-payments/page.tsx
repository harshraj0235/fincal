import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './QRCodePaymentsClient';

export const metadata: Metadata = {
  title: "QR Code Payments Guide",
  description: "QR code = Quick Response code (square barcode). Merchant displays QR, you scan with UPI app (GPay/PhonePe), enter amount, pay.",
  alternates: {
    canonical: 'https://moneycal.in/learn/fintech/qrcode-payments/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
