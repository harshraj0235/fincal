import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CURRENT_DA_PERCENT,
  CURRENT_DA_EFFECTIVE,
  CURRENT_DA_SOURCE,
  ESTIMATE_DA_PERCENT,
  PAY_LEVELS,
  DA_HISTORY,
  daAmount,
  inr,
} from '@/lib/daInfo';

export const metadata: Metadata = {
  title: `DA Tracker — Abhi DA ${CURRENT_DA_PERCENT}% Hai, Level-Wise Salary Table`,
  description: `Central government DA abhi ${CURRENT_DA_PERCENT}% hai (${CURRENT_DA_EFFECTIVE} se, DoE order). Level 1 se 18 tak DA amount table, DA history, agli badhotri kab aur kitni ho sakti hai (AICPI-IW anumaan) — sab Hindi me, ek page par.`,
  keywords:
    'DA tracker, dearness allowance 63 percent, DA hike January 2027, DA level wise table, mahangai bhatta, DA arrear calculator, डीए कितना है',
  alternates: { canonical: 'https://moneycal.in/da-tracker/' },
  openGraph: {
    title: `DA Tracker — Abhi DA ${CURRENT_DA_PERCENT}%, Level-Wise Table`,
    description:
      'DA ki taaza dar, level-wise amount table, history aur agli badhotri ka anumaan — Hindi me.',
    url: 'https://moneycal.in/da-tracker/',
    type: 'website',
    locale: 'hi_IN',
    images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: 'MoneyCal' }],
  },
  twitter: { card: 'summary_large_image', images: ['https://moneycal.in/opengraph-image'] },
};

const FAQ = [
  {
    q: `Abhi DA kitna percent hai?`,
    a: `Abhi central government employees aur pensioners ke liye DA/DR ${CURRENT_DA_PERCENT}% hai, jo ${CURRENT_DA_EFFECTIVE} se lagu hai. Iska aadhar ${CURRENT_DA_SOURCE} hai.`,
  },
  {
    q: 'DA kab-kab badhta hai?',
    a: 'DA saal me do baar revise hota hai — January aur July se. Dar AICPI-IW (All India Consumer Price Index for Industrial Workers) ke pichhle 12 mahine ke ausat par tay hoti hai. Order aam taur par kuch mahine baad aata hai, isliye arrear milta hai.',
  },
  {
    q: `Agli DA badhotri kitni ho sakti hai?`,
    a: `AICPI-IW ke trend se January 2027 se DA lagbhag ${ESTIMATE_DA_PERCENT}% tak jaane ka anumaan hai. Dhyaan dein — ye sirf anumaan hai, sarkari ghoshna nahi. Asli dar December 2026 ke CPI aankde (January 2027 ke ant me) ke baad hi pakki hogi.`,
  },
  {
    q: 'DA 50% hone par kya badla tha?',
    a: 'Jab DA 50% hua (January 2024), to HRA ki dar bhi badh gayi — X/Y/Z shaharon ke liye 30%/20%/10%. Agli HRA badhotri DA ke 100% hone par hogi, isliye sirf DA badhne se HRA percent nahi badhta.',
  },
];

export default function DaTrackerPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="bg-[#f6f9ff]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── Header ── */}
      <section className="border-b border-blue-100 bg-white px-4 pb-8 pt-8 sm:pt-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-600">
            Sarkari Karmchari · Pensioner · Roz Update
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
            DA Tracker — महंगाई भत्ता कितना है?
          </h1>
          <div className="mx-auto mt-6 max-w-md rounded-3xl bg-gradient-to-br from-[#0a2540] via-blue-900 to-blue-700 p-6 text-white shadow-md">
            <p className="text-xs font-black uppercase tracking-widest text-blue-200">Abhi DA / DR</p>
            <p className="mt-1 text-6xl font-black">{CURRENT_DA_PERCENT}%</p>
            <p className="mt-2 text-sm text-blue-100">
              {CURRENT_DA_EFFECTIVE} se lagu · {CURRENT_DA_SOURCE}
            </p>
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-600">
            Agli badhotri <strong>January 2027</strong> se expected hai. AICPI-IW trend se DA lagbhag{' '}
            <strong>{ESTIMATE_DA_PERCENT}%</strong> tak ja sakta hai — ye <em>anumaan</em> hai,
            ghoshna nahi. December 2026 ka CPI aankda January 2027 ke ant me aayega, tabhi dar pakki hogi.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm font-bold">
            <Link href="/kitna-milega/" className="rounded-full bg-amber-400 px-4 py-2 text-[#0a2540] transition hover:bg-amber-300">
              Kitna Milega? Arrears + 8th Pay Checker →
            </Link>
            <Link href="/mera-moneycal/" className="rounded-full bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
              Mera DA Hisaab (Basic Pay Dalein) →
            </Link>
            <Link href="/calculators/da-arrears-estimator-calculator/" className="rounded-full border border-blue-200 bg-white px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              DA Arrear Calculator
            </Link>
            <Link href="/calculators/8th-pay-commission-calculator/" className="rounded-full border border-blue-200 bg-white px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              8th Pay Calculator
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8">
        {/* ── Level-wise table ── */}
        <section className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7" aria-label="Level wise DA table">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">
            Level-Wise DA Amount — {CURRENT_DA_PERCENT}% par (shuruaati basic par)
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Har level ki shuruaati (entry) basic pay par DA kitna banta hai. Aapki basic zyada hai
            to DA bhi usi hisaab se zyada hoga — apna exact hisaab{' '}
            <Link href="/mera-moneycal/" className="font-bold text-blue-700 underline">Mera MoneyCal</Link> par dekhein.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-blue-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-2 pr-3 font-black">Pay Level</th>
                  <th className="py-2 pr-3 font-black">Shuruaati Basic</th>
                  <th className="py-2 pr-3 font-black">DA {CURRENT_DA_PERCENT}%</th>
                  <th className="py-2 pr-3 font-black">Basic + DA</th>
                  <th className="py-2 font-black">DA {ESTIMATE_DA_PERCENT}% par (anumaan)</th>
                </tr>
              </thead>
              <tbody>
                {PAY_LEVELS.map((p) => (
                  <tr key={p.level} className="border-b border-slate-100 last:border-0">
                    <td className="py-2 pr-3 font-bold text-slate-900">{p.level}</td>
                    <td className="py-2 pr-3 text-slate-700">{inr(p.entryBasic)}</td>
                    <td className="py-2 pr-3 font-bold text-blue-700">{inr(daAmount(p.entryBasic))}</td>
                    <td className="py-2 pr-3 text-slate-700">{inr(p.entryBasic + daAmount(p.entryBasic))}</td>
                    <td className="py-2 text-slate-500">{inr(daAmount(p.entryBasic, ESTIMATE_DA_PERCENT))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Note: {ESTIMATE_DA_PERCENT}% wala column sirf anumaan hai. HRA, TA aur katauti is table me shaamil nahi hain.
          </p>
        </section>

        {/* ── How DA is decided ── */}
        <section className="mt-6 rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7" aria-label="DA kaise tay hota hai">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">DA Kaise Tay Hota Hai?</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-700">
            <p>
              DA mahangai ke hisaab se badhta hai. Labour Bureau har mahine <strong>AICPI-IW</strong>{' '}
              (mazdooron ke liye mahangai suchkank) jaari karta hai. Pichhle 12 mahine ke ausat se
              DA ki dar nikali jaati hai.
            </p>
            <p>
              Saal me <strong>do baar</strong> — <strong>January</strong> aur <strong>July</strong> se —
              nayi dar lagu hoti hai. Cabinet ki manjuri aur DoE order aane me kuch mahine lag jaate hain,
              isliye beech ke mahino ka paisa <strong>arrear</strong> ke roop me ek saath milta hai.
            </p>
            <p>
              Pensioners ke liye yahi dar <strong>DR (Dearness Relief)</strong> kehlati hai aur pension
              par usi percent se milti hai.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
            <Link href="/calculators/da-salary-increment-calculator/" className="rounded-full border border-blue-200 px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              DA Badhne Par Salary Calculator
            </Link>
            <Link href="/calculators/pension-da-dr-increase-calculator/" className="rounded-full border border-blue-200 px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              Pension DR Calculator
            </Link>
            <Link href="/guides/da-68-percent-hone-par-salary-kitni-badhegi-hindi-guide/" className="rounded-full border border-blue-200 px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              DA {ESTIMATE_DA_PERCENT}% Par Salary Kitni Badhegi?
            </Link>
          </div>
        </section>

        {/* ── History ── */}
        <section className="mt-6 rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7" aria-label="DA history">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">DA History (7th Pay Commission)</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="border-b border-blue-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-2 pr-3 font-black">Kab Se Lagu</th>
                  <th className="py-2 pr-3 font-black">DA Dar</th>
                  <th className="py-2 font-black">Note</th>
                </tr>
              </thead>
              <tbody>
                {[...DA_HISTORY].reverse().map((h) => (
                  <tr key={h.effective} className="border-b border-slate-100 last:border-0">
                    <td className="py-2 pr-3 font-bold text-slate-900">{h.effective}</td>
                    <td className="py-2 pr-3 font-black text-blue-700">{h.percent}%</td>
                    <td className="py-2 text-slate-600">{h.note || ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Source: Department of Expenditure ke samay-samay par jaari DA orders. 8th Pay Commission
            lagu hone par DA basic pay me merge hokar nayi shuruaat hogi — uska hisaab{' '}
            <Link href="/calculators/eighth-pay-commission-inhand-salary-calculator/" className="font-bold text-blue-700 underline">
              8th Pay In-Hand Salary Calculator
            </Link>{' '}
            par dekhein.
          </p>
        </section>

        {/* ── FAQ ── */}
        <section className="mt-6 rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7" aria-label="Aksar puche jaane wale sawaal">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">अक्सर पूछे जाने वाले सवाल</h2>
          <div className="mt-4 space-y-4">
            {FAQ.map((f) => (
              <div key={f.q}>
                <h3 className="font-black text-slate-900">{f.q}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
