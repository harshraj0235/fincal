import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BalanceTransferClient';

export const metadata: Metadata = {
  title: "Car Loan Balance Transfer | बैलेंस ट्रांसफर गाइड",
  description: "Balance Transfer means shifting your existing car loan from one bank to another bank offering lower interest rate.",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/balance-transfer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
