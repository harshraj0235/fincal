import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceYearlyForecastClient';

export const metadata: Metadata = {
  title: "Financial Yearly Forecast",
  description: "Get your comprehensive 2025 financial forecast with monthly breakdowns and detailed predictions",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-yearly-forecast/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
