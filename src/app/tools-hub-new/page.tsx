import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ToolsHubNewClient';

export const metadata: Metadata = {
  title: "Financial Tools Hub",
  description: "Comprehensive suite of financial planning tools to help you make informed decisions and achieve your financial goals.",
  alternates: {
    canonical: 'https://moneycal.in/tools-hub-new/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
