import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPWithdrawalPlannerClient';

export const metadata: Metadata = {
  title: "SIP Withdrawal Planner",
  description: "Plan systematic withdrawals from your SIP investments and ensure your corpus lasts throughout your retirement years.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/sipwithdrawal-planner/'
  }
};

export default function Page() {
  return <ClientComponent />;
}
