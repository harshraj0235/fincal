import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import KitnaMilegaClient from './KitnaMilegaClient';
import { CURRENT_DA_PERCENT, ESTIMATE_DA_PERCENT, PAY_LEVELS, daAmount, inr } from '@/lib/daInfo';

export const metadata: Metadata = {
  title: 'Kitna Milega? DA Arrears + 8th Pay Salary Checker — 3 Jan 2027',
  description: `Pay level aur basic pay dalein — DA ${CURRENT_DA_PERCENT}% se ${ESTIMATE_DA_PERCENT}% anumaan par mahine kitna zyada, arrears kitna, aur 8th Pay fitment par nayi basic kitni ho sakti hai. Share card ke saath, bina login, bina APK.`,
  keywords: 'kitna milega, DA arrears calculator, 8th pay commission salary calculator, DA 68 percent salary, fitment factor calculator, sarkari karmchari salary badhotri',
  alternates: { canonical: 'https://moneycal.in/kitna-milega/' },
  openGraph: {
    title: 'Kitna Milega? DA Arrears + 8th Pay Salary Checker',
    description: 'Apna level aur basic dalein, badhotri aur arrears ka hisaab share card ke saath dekhein.',
    url: 'https://moneycal.in/kitna-milega/', type: 'website', locale: 'hi_IN',
    images: [{ url: 'https://moneycal.in/images/kitna-milega/kitna-milega-og.svg', width: 1200, height: 675, alt: 'Kitna Milega DA 8th Pay checker' }],
  },
  twitter: { card: 'summary_large_image', images: ['https://moneycal.in/images/kitna-milega/kitna-milega-og.svg'] },
};

const FAQ = [
  { q: 'DA 68% pakka hai kya?', a: `Nahi. Abhi DA ${CURRENT_DA_PERCENT}% hai. ${ESTIMATE_DA_PERCENT}% AICPI-IW trend par aadharit anumaan hai — asli dar sarkari order ke baad hi pakki hogi.` },
  { q: '8th Pay me fitment factor kitna hoga?', a: 'Sarkar ne abhi fitment factor ghoshit nahi kiya hai. Is page par 1.83, 2.00 aur 2.28 ke teen anumaan dikhaye gaye hain taaki aap sambhavna samajh sakein.' },
  { q: 'Arrears kaise banta hai?', a: 'Nayi DA dar January ya July se lagu hoti hai, lekin order kuch mahine baad aata hai. Beech ke mahino ka antar ek saath arrears ke roop me milta hai.' },
  { q: 'Kya mujhe koi app download karna hoga?', a: 'Bilkul nahi. Ye hisaab sirf is website par hai. DA ya 8th Pay ke naam par APK bhejne wale fake ho sakte hain — download mat karein, OTP mat dein.' },
];

export default function KitnaMilegaPage() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const level6 = PAY_LEVELS.find((p) => p.level === 'Level 6')!;
  const gain6 = daAmount(level6.entryBasic, ESTIMATE_DA_PERCENT) - daAmount(level6.entryBasic);
  return (
    <main className="bg-[#f6f9ff]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="border-b border-blue-100 bg-white px-4 pb-8 pt-8 sm:pt-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">Sarkari Karmchari · Pensioner · 3 January 2027</p>
          <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
            Kitna Milega? DA Arrears + 8th Pay Checker
          </h1>
          <ul className="mx-auto mt-5 max-w-2xl space-y-1 text-left text-[15px] font-bold leading-relaxed text-slate-700">
            <li>• Level 6 (basic {inr(level6.entryBasic)}) ko DA {ESTIMATE_DA_PERCENT}% anumaan par mahine {inr(gain6)} zyada mil sakta hai.</li>
            <li>• 3 mahine ka arrears usi hisaab se {inr(gain6 * 3)} banega — apna level daal kar exact rakam dekhein.</li>
            <li>• 8th Pay fitment ke teen anumaan aur share card — bina login, bina APK download.</li>
          </ul>
          <p className="mt-4 text-sm font-bold text-slate-500">
            Harsh Raj, Founder &amp; Editor · Published 3 Jan 2027, 12:10 AM IST · Updated 3 Jan 2027, 12:10 AM IST
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/kitna-milega/kitna-milega-og.svg" alt="Sarkari karmchari salary slip aur calculator dekhte hue — Kitna Milega checker"
            width={1200} height={675} className="mx-auto mt-6 w-full max-w-3xl rounded-3xl shadow-sm" />
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <KitnaMilegaClient />

        <section className="mt-6 rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">Level-Wise: DA {ESTIMATE_DA_PERCENT}% Anumaan Par Mahine Kitna Zyada?</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead><tr className="border-b border-blue-100 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-2 pr-3 font-black">Pay Level</th>
                <th className="py-2 pr-3 font-black">Shuruaati Basic</th>
                <th className="py-2 pr-3 font-black">Mahine Zyada</th>
                <th className="py-2 font-black">3 Mahine Arrears</th>
              </tr></thead>
              <tbody>
                {PAY_LEVELS.slice(0, 12).map((p) => {
                  const g = daAmount(p.entryBasic, ESTIMATE_DA_PERCENT) - daAmount(p.entryBasic);
                  return (
                    <tr key={p.level} className="border-b border-slate-100 last:border-0">
                      <td className="py-2 pr-3 font-bold">{p.level}</td>
                      <td className="py-2 pr-3">{inr(p.entryBasic)}</td>
                      <td className="py-2 pr-3 font-black text-blue-700">+{inr(g)}</td>
                      <td className="py-2 font-bold text-emerald-700">{inr(g * 3)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Source: abhi ki DA dar {CURRENT_DA_PERCENT}% Department of Expenditure ke order se hai. {ESTIMATE_DA_PERCENT}% aur fitment
            factor anumaan hain, sarkari ghoshna nahi. Poori jaankari ke liye <Link href="/da-tracker/" className="font-bold text-blue-700 underline">DA Tracker</Link> dekhein.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
            <Link href="/da-tracker/" className="rounded-full border border-blue-200 px-4 py-2 text-[#0a2540]">DA Tracker</Link>
            <Link href="/mera-moneycal/" className="rounded-full border border-blue-200 px-4 py-2 text-[#0a2540]">Mera MoneyCal</Link>
            <Link href="/calculators/8th-pay-commission-calculator/" className="rounded-full border border-blue-200 px-4 py-2 text-[#0a2540]">8th Pay Calculator</Link>
            <Link href="/calculators/da-arrears-estimator-calculator/" className="rounded-full border border-blue-200 px-4 py-2 text-[#0a2540]">DA Arrear Calculator</Link>
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">अक्सर पूछे जाने वाले सवाल</h2>
          <div className="mt-4 space-y-4">
            {FAQ.map((f) => (
              <div key={f.q}><h3 className="font-black text-slate-900">{f.q}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{f.a}</p></div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-slate-500">
            Disclaimer: Ye page sirf jaankari aur anumaan ke liye hai. Asli DA dar, arrears aur 8th Pay ke niyam
            sarkari order ke baad hi pakke honge. Koi bhi rakam guarantee nahi hai.
          </p>
        </section>
      </div>
    </main>
  );
}
