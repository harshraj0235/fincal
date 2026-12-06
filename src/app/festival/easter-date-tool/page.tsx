import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EasterDateToolClient';

export const metadata: Metadata = {
  title: "Easter 2026 Date Tool",
  description: "Find exact Easter and Good Friday dates for any year. Includes Western (Gregorian) and Orthodox (Julian) Easter with Holy Week calendar download.",
  alternates: {
    canonical: 'https://moneycal.in/festival/easter-date-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
