import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ToolPlaceholderClient';

export const metadata: Metadata = {
  title: "Tool Placeholder",
  description: "Use our advanced Tool Placeholder to simulate scenarios, project financial outcomes, and make smarter decisions instantly.",
  alternates: {
    canonical: 'https://moneycal.in/tools/tool-placeholder/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
