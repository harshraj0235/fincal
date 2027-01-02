import React from 'react';
import Link from "next/link";
import {
  Calculator, TrendingUp, BookOpen, Landmark, Newspaper,
  ChevronRight, Shield, BarChart3, PiggyBank,
  GraduationCap, IndianRupee, Sparkles,
  Receipt, Briefcase, Heart,
  CheckCircle2, ArrowRight,
  Search, Banknote, Home as HomeIcon, Car, Coins,
  Flame, Clock3, BadgeIndianRupee, ScrollText, LineChart, Cpu
} from 'lucide-react';
import { Metadata } from 'next';
import { guides } from '@/data/guides';
import { ResponsiveAd } from '@/components/BannerAd';
import { CALCULATOR_COUNT_LABEL, RATES_LINE } from '@/lib/siteFacts';
import { TRENDING_PICKS, TRENDING_UPDATED } from '@/lib/trendingPicks';

const PAGE_TITLE = `SIP, EMI, Income Tax Calculator 2027 — ${CALCULATOR_COUNT_LABEL} Free, Bina Login`;
const PAGE_DESCRIPTION = `EMI kitni, SIP se kitna, tax kitna — ${CALCULATOR_COUNT_LABEL} free money calculators bina login, turant hisaab. Roz Hindi finance khabar, sarkari naukri 2027, yojana aur sone-chandi ke bhav.`;
const PAGE_KEYWORDS = 'SIP calculator, EMI calculator, income tax calculator 2026-27, mutual fund calculator, gold rate today, silver rate today, IPO GMP 2027, PPF calculator, NPS calculator, home loan EMI calculator, car loan EMI calculator, FD calculator, RD calculator, gratuity calculator, HRA calculator, lumpsum calculator, CAGR calculator, step up SIP calculator, retirement planning calculator, SWP calculator, loan prepayment calculator, TDS calculator, GST calculator, financial calculator India, MoneyCal, free financial tools India, sarkari yojana, government schemes 2027, financial literacy India, AI financial assistant, sarkari naukri, एसआईपी कैलकुलेटर, ईएमआई कैलकुलेटर, इनकम टैक्स कैलकुलेटर, गोल्ड रेट आज, म्यूचुअल फंड कैलकुलेटर, होम लोन कैलकुलेटर';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: PAGE_KEYWORDS,
  alternates: { canonical: 'https://moneycal.in/' },
};

const FAQ_ITEMS = [
  { question: 'MoneyCal क्या है?', answer: `MoneyCal भारत के लिए एक free financial calculator platform है। यहाँ ${CALCULATOR_COUNT_LABEL} calculators (SIP, EMI, Income Tax, PPF, NPS, FD, etc.), daily Hindi finance guides, sarkari jobs, government schemes और AI assistant — सब कुछ एक ही जगह मिलता है। पूरी तरह free, no login required।` },
  { question: 'SIP Calculator कैसे use करें?', answer: 'Monthly investment amount, expected return rate और investment period डालें। Calculator total invested amount, estimated returns और final corpus दिखाएगा। Step-up SIP option भी available है।' },
  { question: 'EMI Calculator से Home Loan की EMI कैसे calculate करें?', answer: 'Loan Amount, Interest Rate (annual) और Loan Tenure enter करें। Calculator instantly monthly EMI, total interest payable और total payment दिखाएगा। Home, Car, Personal — किसी भी loan के लिए काम करता है।' },
  { question: 'Income Tax Calculator 2026-27 कैसे काम करता है?', answer: 'Annual salary, HRA, other income और deductions enter करें। Calculator Old vs New Tax Regime दोनों compare करके बताएगा कौन सा regime बेहतर है। FY 2026-27 slabs के according updated है।' },
  { question: 'क्या MoneyCal पूरी तरह free है?', answer: `हाँ, MoneyCal 100% free है! सभी ${CALCULATOR_COUNT_LABEL} calculators, guides, jobs और schemes बिना registration या payment के use कर सकते हैं।` },
  { question: 'Gold Rate Today कैसे check करें?', answer: 'Gold Rate page पर 22K और 24K rates, major cities के rates, historical charts और gold investment calculator मिलेगा। Silver rates भी available हैं।' },
  { question: 'Sarkari Jobs की जानकारी कहाँ मिलेगी?', answer: 'MoneyCal Jobs section में SSC, Banking, Railway, UPSC जैसी भर्तियों की eligibility, last date, salary और official apply link मिलेगा — salary calculator के साथ।' },
  { question: 'Government Schemes 2027 की जानकारी कहाँ मिलेगी?', answer: 'Schemes section में PM Kisan, Ayushman Bharat, Sukanya Samriddhi, Atal Pension, Mudra Loan समेत 50+ schemes की eligibility, application process और benefits मिलेंगे।' },
];

const POPULAR_CALCULATORS = [
  { id: 'sip-calculator', name: 'SIP Calculator', hindi: 'SIP से कितना बनेगा?', icon: TrendingUp, color: 'from-emerald-500 to-teal-600' },
  { id: 'emi-calculator', name: 'EMI Calculator', hindi: 'महीने की EMI कितनी?', icon: IndianRupee, color: 'from-blue-500 to-indigo-600' },
  { id: 'income-tax-calculator', name: 'Income Tax', hindi: 'Tax कितना लगेगा?', icon: Landmark, color: 'from-red-500 to-rose-600' },
  { id: 'mutual-fund-returns-calculator', name: 'Mutual Fund', hindi: 'Returns कितने मिले?', icon: BarChart3, color: 'from-purple-500 to-violet-600' },
  { id: 'ppf-calculator', name: 'PPF Calculator', hindi: 'PPF maturity कितनी?', icon: PiggyBank, color: 'from-amber-500 to-orange-600' },
  { id: 'fd-calculator', name: 'FD Calculator', hindi: 'FD पर ब्याज कितना?', icon: Banknote, color: 'from-green-500 to-emerald-600' },
  { id: 'home-loan-calculator', name: 'Home Loan', hindi: 'घर का loan EMI?', icon: HomeIcon, color: 'from-sky-500 to-blue-600' },
  { id: 'gst-calculator', name: 'GST Calculator', hindi: 'GST 5% / 18% / 40%', icon: Receipt, color: 'from-pink-500 to-fuchsia-600' },
  { id: 'nps-calculator', name: 'NPS Calculator', hindi: 'Pension कितनी बनेगी?', icon: Shield, color: 'from-indigo-500 to-blue-600' },
  { id: 'rd-calculator', name: 'RD Calculator', hindi: 'RD maturity कितनी?', icon: Coins, color: 'from-lime-500 to-green-600' },
  { id: 'car-loan-calculator', name: 'Car Loan', hindi: 'Car EMI कितनी?', icon: Car, color: 'from-orange-500 to-red-600' },
  { id: 'retirement-calculator', name: 'Retirement', hindi: 'Retirement corpus?', icon: GraduationCap, color: 'from-teal-500 to-cyan-600' },
];

const SECTIONS = [
  { name: 'Calculators', hindi: 'हिसाब-किताब', desc: `SIP, EMI, tax, PPF, salary — ${CALCULATOR_COUNT_LABEL} free tools, seconds में जवाब`, href: '/calculators/', icon: Calculator, accent: 'bg-blue-700' },
  { name: 'Guides', hindi: 'पैसा ख़बर', desc: 'रोज़ Hindi finance news — sources के साथ, बिना jargon', href: '/guides/', icon: Newspaper, accent: 'bg-blue-600' },
  { name: 'Technology / AI', hindi: 'AI ख़बर', desc: 'AI, tech business aur finance se judi technology khabar roz Hindi me', href: '/technology/', icon: Cpu, accent: 'bg-indigo-700' },
  { name: 'Sarkari Jobs', hindi: 'नौकरी', desc: 'SSC, Banking, Railway भर्तियाँ + salary calculator', href: '/jobs/', icon: Briefcase, accent: 'bg-emerald-700' },
  { name: 'Schemes', hindi: 'सरकारी योजना', desc: 'PM-Kisan, Ayushman, Ladli Behna — eligibility check', href: '/schemes/', icon: ScrollText, accent: 'bg-amber-600' },
  { name: 'Rates', hindi: 'आज के भाव', desc: 'Gold, silver, FD, PPF rates — रोज़ एक ही जगह', href: '/rates/', icon: LineChart, accent: 'bg-purple-700' },
  { name: 'Learn', hindi: 'पैसा सीखो', desc: 'Investing, tax, credit score — depth में समझो', href: '/learn/', icon: BookOpen, accent: 'bg-teal-700' },
];

const RATES_STRIP = [
  { label: 'PPF', value: '7.1%', note: 'Jan–Mar 2027', href: '/calculators/ppf-calculator' },
  { label: 'EPF', value: '8.25%', note: 'FY 2025-26', href: '/rates/' },
  { label: 'RBI Repo', value: '6.00%', note: '4 Dec 2026', href: '/guides/' },
  { label: 'GST', value: '5/18/40%', note: 'GST 2.0 slabs', href: '/gst-tools/gst-calculator' },
  { label: 'Gold Rate', value: 'आज का भाव', note: '22K / 24K city-wise', href: '/gold-rate' },
  { label: 'IPO GMP', value: 'Live track', note: 'Allotment + listing', href: '/ipo' },
];

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'MoneyCal',
  alternateName: 'MoneyCal.in',
  url: 'https://moneycal.in',
  description: PAGE_DESCRIPTION,
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: 'https://moneycal.in/finance-gpt?q={search_term_string}' },
    'query-input': 'required name=search_term_string',
  },
};

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MoneyCal',
  url: 'https://moneycal.in',
  logo: 'https://moneycal.in/apple-icon',
  description: 'Free financial calculators, Hindi finance news, sarkari jobs and schemes for India',
  sameAs: ['https://t.me/moneycalx','https://x.com/moneycalindia','https://youtube.com/@moneycalindia','https://www.instagram.com/moneycal.in/','https://in.pinterest.com/moneycalin/','https://moneycal.quora.com/','https://whatsapp.com/channel/0029Va4h1t39Gv7TgnHsR31j'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', url: 'https://moneycal.in/contact-us' },
};

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function SectionHead({ kicker, title, href, linkLabel }: { kicker: string; title: string; href: string; linkLabel: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 border-b border-blue-100 pb-3">
      <div>
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-600">{kicker}</p>
        <h2 className="text-2xl font-black leading-tight text-slate-950 sm:text-[32px]">{title}</h2>
      </div>
      <Link href={href} className="mb-1 shrink-0 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-blue-700">
        {linkLabel} →
      </Link>
    </div>
  );
}

export default function Home() {
  const sortedGuides = [...guides].sort((a,b)=>+new Date(b.published_at)-+new Date(a.published_at));
  const lead = sortedGuides[0];
  const sideStories = sortedGuides.slice(1, 5);
  const mostRead = sortedGuides.slice(11, 16);
  const latest = sortedGuides.slice(5, 11);
  const tickerItems = sortedGuides.slice(0, 8);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f8ff] font-sans text-slate-900 antialiased selection:bg-blue-200">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA) }} />

      {/* ── LIVE TICKER ── */}
      <div className="bg-blue-600 text-white">
        <div className="mx-auto flex max-w-7xl items-stretch">
          <span className="flex shrink-0 items-center gap-1.5 bg-[#0a2540] px-3 py-2 text-[11px] font-black tracking-widest">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            LIVE
          </span>
          <div className="relative flex-1 overflow-hidden" aria-label="Trending finance news">
            <div className="mc-ticker flex w-max items-center gap-8 whitespace-nowrap px-4 py-2 text-[13px] font-semibold">
              {[...tickerItems, ...tickerItems].map((g, i) => (
                <Link key={g.slug + i} href={`/guides/${g.slug}/`} className="flex items-center gap-8 hover:text-amber-300">
                  {g.title} <span className="text-amber-300">◆</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── MASTHEAD ── */}
      <section className="border-b border-blue-100 bg-white px-4 pb-6 pt-7 sm:pt-10">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">
            भारत का अपना पैसा अख़बार · Hindi + English · {lead ? fmtDate(lead.published_at) : ''}
          </p>
          <h1 className="mx-auto mt-3 max-w-4xl text-[34px] font-black leading-[1.12] tracking-tight text-slate-950 sm:text-6xl">
            पैसा + नौकरी की हर ख़बर,
            <span className="text-blue-600"> हिसाब के साथ।</span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-lg">
            SIP, EMI, tax, gold, IPO, sarkari jobs और योजनाएँ — रोज़ की ख़बर simple Hindi में,
            और हर ख़बर के साथ free calculator. No login, no jargon.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {SECTIONS.map((s) => (
              <Link key={s.href} href={s.href} className="rounded-full border border-blue-200 bg-white px-4 py-2 text-[13px] font-bold text-[#0a2540] transition hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white">
                {s.hindi} · {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── RATES STRIP ── */}
      <section className="border-b border-slate-200 bg-white px-4" aria-label="Aaj ke rates">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-slate-100 lg:grid-cols-6">
          {RATES_STRIP.map((r) => (
            <Link key={r.label} href={r.href} className="group px-3 py-3 text-center sm:py-4">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{r.label}</p>
              <p className="text-base font-black text-blue-600 group-hover:text-blue-700 sm:text-xl">{r.value}</p>
              <p className="hidden text-[11px] text-slate-500 sm:block">{r.note}</p>
            </Link>
          ))}
        </div>
      </section>


      {/* ── AAJ TRENDING (viral picks, roz 3 PM update) ── */}
      <section className="px-4 pt-6" aria-label="Aaj trending">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.25em] text-red-600">
                <Flame className="h-4 w-4" aria-hidden="true" /> Trending · {TRENDING_UPDATED}
              </p>
              <h2 className="mt-1 text-2xl font-black leading-tight text-slate-950 sm:text-[32px]">आज Trending — सबसे चर्चित</h2>
            </div>
            <Link href="/trending/" className="mb-1 shrink-0 rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700">
              Sab Trending →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {TRENDING_PICKS.map((p, i) => (
              <article key={p.href}>
                <Link
                  href={p.href}
                  className={`group block h-full rounded-2xl p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${
                    i === 0
                      ? 'bg-gradient-to-br from-red-600 via-orange-600 to-amber-500 text-white'
                      : 'border border-orange-100 bg-white hover:border-orange-300'
                  }`}
                >
                  <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${i === 0 ? 'text-amber-100' : 'text-red-600'}`}>
                    #{i + 1} · {p.tag}
                  </p>
                  <h3 className={`mt-2 font-black leading-snug ${i === 0 ? 'text-lg' : 'text-[15px] text-slate-950'}`}>{p.title}</h3>
                  <p className={`mt-1.5 line-clamp-2 text-[13px] leading-relaxed ${i === 0 ? 'text-orange-50' : 'text-slate-600'}`}>{p.hindi}</p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK TILES (C2 fintech) ── */}
      <section className="px-4 pt-6" aria-label="Quick calculators">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ['SIP', 'कितना बनेगा?', '/calculators/sip-calculator'],
            ['EMI', 'महीने की EMI?', '/calculators/emi-calculator'],
            ['Tax', 'कितना लगेगा?', '/calculators/income-tax-calculator'],
            ['Jobs', 'Sarkari Naukri', '/jobs/'],
          ].map(([name, hindi, href]) => (
            <Link key={href} href={href} className="group rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg">
              <p className="text-2xl font-black text-blue-600">{name}</p>
              <p className="mt-1 text-sm font-semibold text-[#0a2540]">{hindi}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── MERA MONEYCAL ── */}
      <section className="px-4 pt-6" aria-label="Mera MoneyCal">
        <div className="mx-auto max-w-7xl">
          <Link href="/mera-moneycal/" className="group block rounded-3xl bg-gradient-to-r from-[#0a2540] via-blue-900 to-blue-700 p-6 shadow-md transition hover:shadow-xl sm:p-8">
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-200">Naya · Bina Login</p>
            <p className="mt-2 text-2xl font-black leading-tight text-white sm:text-3xl">
              मेरा MoneyCal — आपका DA, आपके शहर का सोना, आपकी भर्ती
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
              Basic pay aur shahar ek baar save karein — har baar aapka hisaab taiyaar milega.
              Saath me <span className="font-bold text-white underline decoration-blue-300">DA Tracker</span> aur{' '}
              <span className="font-bold text-white underline decoration-blue-300">PM Kisan Status Hub</span> bhi.
            </p>
            <span className="mt-4 inline-block rounded-full bg-white px-5 py-2.5 text-sm font-black text-blue-800 transition group-hover:bg-blue-50">
              Mera Page Banayein →
            </span>
          </Link>
        </div>
      </section>

      {/* ── LEAD STORY GRID ── */}
      <section className="px-4 py-8 sm:py-10" aria-label="Top stories">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
          {/* Lead */}
          {lead && (
            <article className="lg:col-span-6">
              <Link href={`/guides/${lead.slug}/`} className="group block">
                <div className="overflow-hidden rounded-2xl shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={lead.image || '/images/blog-default.jpg'} alt={lead.image_alt || lead.title} width={1200} height={675} className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                </div>
                <p className="mt-4 flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.18em] text-blue-600">
                  <Flame className="h-3.5 w-3.5" /> Top Story · {fmtDate(lead.published_at)}
                </p>
                <h2 className="mt-2 text-[28px] font-black leading-[1.2] text-slate-950 group-hover:underline decoration-blue-500 decoration-[3px] underline-offset-4 sm:text-4xl">
                  {lead.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">{lead.meta_description}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-black text-blue-700">
                  पूरी ख़बर पढ़ो <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </p>
              </Link>
            </article>
          )}

          {/* Side stories */}
          <div className="lg:col-span-3">
            <h2 className="mb-3 flex items-center gap-2 border-b border-blue-100 pb-2 text-sm font-black uppercase tracking-widest">
              <Clock3 className="h-4 w-4 text-blue-600" /> ताज़ा ख़बरें
            </h2>
            <div className="divide-y divide-slate-200">
              {sideStories.map((g) => (
                <article key={g.slug} className="py-3 first:pt-1">
                  <Link href={`/guides/${g.slug}/`} className="group flex gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.image || '/images/blog-default.jpg'} alt={g.image_alt || g.title} width={240} height={135} loading="lazy" className="h-[62px] w-[104px] shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-black uppercase tracking-widest text-blue-700">{fmtDate(g.published_at)}</p>
                      <h3 className="mt-0.5 line-clamp-3 text-[15px] font-bold leading-snug text-slate-950 group-hover:text-blue-700">{g.title}</h3>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
            <Link href="/guides/" className="mt-2 inline-block text-sm font-black text-blue-700 hover:underline">सारी ख़बरें देखो →</Link>
          </div>

          {/* Most read rail */}
          <aside className="lg:col-span-3">
            <div className="rounded-2xl bg-gradient-to-br from-[#0a2540] to-blue-800 p-5 text-white shadow-lg">
              <h2 className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-amber-300">
                <TrendingUp className="h-4 w-4" /> सबसे ज़्यादा पढ़ा
              </h2>
              <ol className="mt-4 space-y-4">
                {mostRead.map((g, i) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}/`} className="group flex gap-3">
                      <span className="text-3xl font-black leading-none text-amber-300">{i + 1}</span>
                      <span className="text-[14px] font-semibold leading-snug text-slate-100 group-hover:text-amber-300">{g.title}</span>
                    </Link>
                  </li>
                ))}
              </ol>
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">Quick hisaab</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {['SIP', 'EMI', 'Tax', 'PPF', 'FD', 'GST'].map((t) => (
                    <Link key={t} href={`/calculators/${t.toLowerCase() === 'tax' ? 'income-tax' : t.toLowerCase()}-calculator`} className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold hover:bg-amber-300 hover:text-slate-950">
                      {t}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ── LATEST GUIDES ── */}
      <section className="px-4 py-6 sm:py-8" id="latest-finance-news" aria-label="Latest finance news">
        <div className="mx-auto max-w-7xl">
          <SectionHead kicker="MoneyCal Finance Hub" title="आज की पैसा ख़बर" href="/guides/" linkLabel="सब guides" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((g, i) => (
              <article key={g.slug} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <Link href={`/guides/${g.slug}/`}>
                  <div className="relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.image || '/images/blog-default.jpg'} alt={g.image_alt || g.title} width={1200} height={675} loading={i === 0 ? 'eager' : 'lazy'} className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                    <span className="absolute left-3 top-3 rounded bg-blue-600 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-white">
                      {g.kind.replace(/-/g, ' ')}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">{fmtDate(g.published_at)} · Hindi guide</p>
                    <h3 className="mt-1.5 text-lg font-black leading-snug text-slate-950 group-hover:text-blue-700">{g.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{g.meta_description}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALCULATORS BAND ── */}
      <section className="bg-gradient-to-br from-[#0a2540] via-blue-900 to-blue-700 px-4 py-10 sm:py-14" id="calculators" aria-label="Popular calculators">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-300">{CALCULATOR_COUNT_LABEL} Free Tools · No Login</p>
              <h2 className="text-2xl font-black text-white sm:text-[32px]">हिसाब-किताब, seconds में</h2>
            </div>
            <Link href="/calculators" className="mb-1 shrink-0 rounded-full bg-amber-300 px-4 py-2 text-xs font-black text-slate-950 transition hover:bg-amber-200">
              सारे calculators →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {POPULAR_CALCULATORS.map((calc) => (
              <Link key={calc.id} href={`/calculators/${calc.id}`} className="group rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white/[0.12]">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${calc.color} shadow-md`}>
                  <calc.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-white">{calc.name}</h3>
                <p className="mt-0.5 text-xs text-slate-400">{calc.hindi}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTIONS ── */}
      <section className="px-4 py-10 sm:py-12" aria-label="MoneyCal sections">
        <div className="mx-auto max-w-7xl">
          <SectionHead kicker="Paisa + Naukri" title="जो चाहिए, यहाँ मिलेगा" href="/guides/" linkLabel="शुरू करो" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SECTIONS.map((sec) => (
              <Link key={sec.href} href={sec.href} className="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${sec.accent} text-white shadow-md`}>
                  <sec.icon className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-black uppercase tracking-widest text-slate-400">{sec.hindi}</p>
                  <h3 className="text-xl font-black text-slate-950 group-hover:text-blue-700">{sec.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{sec.desc}</p>
                </div>
                <ChevronRight className="ml-auto h-5 w-5 shrink-0 self-center text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUESTIONS ── */}
      <section className="px-4 pb-10" aria-label="Popular money questions">
        <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="text-2xl font-black text-slate-950">लोग ये भी पूछते हैं</h2>
          <p className="mt-1 text-sm text-slate-500">सीधा जवाब, calculator के साथ — Hindi + English.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              ['₹10,000 SIP 20 साल में कितना बनेगा?', '/calculators/sip-calculator'],
              ['₹50 लाख home loan की EMI कितनी?', '/calculators/home-loan-calculator'],
              ['₹12.75 लाख salary पर tax कितना?', '/tools/income-tax-calculator'],
              ['Old vs new tax regime — कौनसा better?', '/income-tax/old-vs-new-regime'],
              ['PPF में ₹1.5 लाख सालाना = maturity?', '/calculators/ppf-calculator'],
              ['GST inclusive price से base price?', '/gst-tools/gst-calculator'],
              ['CTC से in-hand salary कैसे निकालें?', '/salary/'],
              ['1 करोड़ के लिए monthly SIP कितनी?', '/mutual-funds/'],
            ].map(([q, href]) => (
              <Link key={href + q} href={href} className="rounded-full border border-slate-200 bg-blue-50 px-4 py-2 text-sm font-semibold transition hover:border-blue-300 hover:text-blue-700">
                {q}
              </Link>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-400">
            {RATES_LINE}
            Calculator results estimates हैं, financial advice नहीं।
          </p>
        </div>
      </section>

      {/* ── AI + NEWSLETTER ── */}
      <section className="px-4 pb-10">
        <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-indigo-700 to-teal-600 p-7 text-white shadow-xl sm:p-9">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-black tracking-widest">
              <Sparkles className="h-3.5 w-3.5 text-yellow-300" /> MONEYCAL AI
            </p>
            <h2 className="mt-4 text-2xl font-black leading-snug sm:text-3xl">पैसों की बात, AI के साथ</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85">
              EMI कितनी होगी? SIP में कितना बनेगा? Tax कैसे बचाएँ? — Hindi या English में पूछो, तुरंत जवाब calculator link के साथ।
            </p>
            <Link href="/finance-gpt" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-black text-blue-700 shadow-lg transition hover:-translate-y-0.5">
              <Search className="h-4 w-4" /> AI से पूछो — Free
            </Link>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-[#0a2540] to-blue-800 p-7 text-white shadow-xl sm:p-9">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-300">MoneyCal Daily</p>
            <h2 className="mt-3 text-2xl font-black leading-snug sm:text-3xl">रोज़ सुबह पैसा वाली ख़बर, 2 minute में</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
              Market, SIP, tax, loan और sarkari jobs updates simple Hindi में। Spam नहीं, सिर्फ़ काम की बात।
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/guides/" className="rounded-full bg-amber-300 px-6 py-3 font-black text-slate-950 transition hover:bg-amber-200">Guides पढ़ना शुरू करो →</Link>
              <Link href="/jobs/" className="rounded-full border border-slate-600 px-6 py-3 font-bold transition hover:border-amber-300 hover:text-amber-300">Sarkari Jobs</Link>
              <a href="https://whatsapp.com/channel/0029Va4h1t39Gv7TgnHsR31j" target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-6 py-3 font-black text-slate-950 transition hover:bg-[#1ebe5b]">WhatsApp Channel Join Karo</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="px-4 pb-12" id="faq" aria-label="FAQ">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 text-center">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-600">FAQ</p>
            <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">अक्सर पूछे जाने वाले सवाल</h2>
          </div>
          <div className="space-y-3">
            {FAQ_ITEMS.map((faq, idx) => (
              <details key={idx} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between p-4 text-sm font-bold text-slate-900 transition hover:text-blue-700 sm:p-5 sm:text-base">
                  <span className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-black text-blue-600">Q{idx + 1}</span>
                    {faq.question}
                  </span>
                  <ChevronRight className="ml-2 h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-90" />
                </summary>
                <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                  <p className="border-l-2 border-blue-100 pl-10 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST ── */}
      <section className="border-t border-slate-200 bg-white px-4 py-10" id="why-moneycal" aria-label="Why MoneyCal">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: CheckCircle2, title: 'Tested formulas', desc: 'Tax, loan, SIP और salary formulas official figures से checked हैं।', color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { icon: Shield, title: 'Privacy first', desc: 'Calculation browser में होता है। No sign-up, numbers store नहीं होते।', color: 'text-blue-600', bg: 'bg-blue-50' },
              { icon: BadgeIndianRupee, title: 'Sources के साथ', desc: 'हर guide में official sources, date और disclaimer — trust के साथ।', color: 'text-purple-600', bg: 'bg-purple-50' },
              { icon: Heart, title: 'Free forever', desc: `No registration, no premium, no hidden charges. ${CALCULATOR_COUNT_LABEL} tools हमेशा free।`, color: 'text-rose-600', bg: 'bg-rose-50' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-100 bg-blue-50/60 p-5 text-center">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${item.bg}`}>
                  <item.icon className={`h-6 w-6 ${item.color}`} />
                </div>
                <h3 className="mt-3 font-bold text-slate-950">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {[
              ['About Us', '/about-us'], ['Editorial Policy', '/editorial-policy'], ['Privacy Policy', '/privacy-policy'],
              ['Terms', '/terms-of-service'], ['Disclaimer', '/disclaimer'], ['Contact', '/contact-us'],
            ].map(([label, path]) => (
              <Link key={path} href={path} className="text-xs font-semibold text-slate-500 hover:text-blue-700 hover:underline">{label}</Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4"><ResponsiveAd slot="7354124908" /></div>
      {/* ── MOBILE BOTTOM NAV ── */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur lg:hidden" aria-label="Quick sections">
        <div className="grid grid-cols-6">
          {[
            { label: 'ख़बर', href: '/guides/', icon: Newspaper },
            { label: 'Calculator', href: '/calculators/', icon: Calculator },
            { label: 'AI/Tech', href: '/technology/', icon: Cpu },
            { label: 'Jobs', href: '/jobs/', icon: Briefcase },
            { label: 'Yojana', href: '/schemes/', icon: ScrollText },
            { label: 'Rates', href: '/rates/', icon: LineChart },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-bold text-slate-600 transition active:text-blue-600">
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
