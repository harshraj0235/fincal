import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BusinessRegistrationGuideClient';

export const metadata: Metadata = {
  title: "Business Registration",
  description: "Sole: ₹0 cost, unlimited liability, owner = business, easiest compliance, suitable for freelancers.",
  alternates: {
    canonical: 'https://moneycal.in/learn/business/business-registration-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
