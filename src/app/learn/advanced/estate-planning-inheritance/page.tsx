import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EstatePlanningInheritanceClient';

export const metadata: Metadata = {
  title: "Estate Planning & Inheritance",
  description: "Estate planning = Wealth transfer strategy. For HNI: (1) Will (basic), (2) Trust (tax planning + control), (3) Family office (₹100Cr+ - manages entire…",
  alternates: {
    canonical: 'https://moneycal.in/learn/advanced/estate-planning-inheritance/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
