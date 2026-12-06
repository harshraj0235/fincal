import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FestivalFinanceMoneyClient';

export const metadata: Metadata = {
  title: "Festival Finance & Money Tools",
  description: "Smart financial planning for festivals! Create festival saving plans, calculate Dhanteras gold investment ROI, plan EMI budgets, track cashback, and…",
  alternates: {
    canonical: 'https://moneycal.in/festival-finance-money/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
