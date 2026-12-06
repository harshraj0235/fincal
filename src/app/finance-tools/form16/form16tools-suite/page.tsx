import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './Form16ToolsSuiteClient';

export const metadata: Metadata = {
  title: "Form 16 Tools Suite",
  description: "Client‑side utilities for extracting, mapping, and generating documents from Form 16 and salary data.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/form16/form16tools-suite/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
