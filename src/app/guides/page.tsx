import type { Metadata } from 'next';
import Link from 'next/link';
import { guides } from '@/data/guides';
import GuidesList, { type GuideCard } from './GuidesList';

const TITLE = 'पैसा ख़बर Hindi में: RBI, Tax, SIP, Bank नियम';
const DESCRIPTION = 'रोज़ की finance ख़बर simple Hindi में — bank, UPI, credit card और tax नियम, SIP, PPF, EMI और sarkari yojana guides, official sources और free calculator के साथ।';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: 'paisa khabar hindi, finance news hindi, bank niyam hindi, upi sms alert, rbi fraud compensation, itr last date, credit card changes, ppf rate, sip news hindi, hindi finance guide, moneycal guides',
  alternates: { canonical: 'https://moneycal.in/guides/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://moneycal.in/guides/',
    siteName: 'MoneyCal',
    locale: 'hi_IN',
    type: 'website',
    images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 630, alt: 'MoneyCal पैसा ख़बर Hindi guides' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
  ...(guides.length === 0 ? { robots: { index: false, follow: true } } : {}),
};

// Date-specific cluster: auto-expires so stale deadline banners never show (Patch 04).
const DEADLINE_EXPIRES_AT = '2027-01-01';
const DEADLINE_CLUSTER: [string, string][] = [
  ['31 दिसंबर: देरी से ITR भरने का आखिरी मौका', '/guides/itr-belated-revised-31-december-2026-hindi-guide/'],
  ['ITR सुधार जनवरी से ₹1,000/₹5,000 fee', '/guides/revised-itr-fee-january-2027-hindi-guide/'],
  ['1 जनवरी से ₹500 तक UPI SMS बंद?', '/guides/upi-sms-alert-500-january-2027-hindi-guide/'],
  ['OTP fraud पर ₹25,000 तक मुआवजा', '/guides/rbi-fraud-compensation-25000-otp-hindi-guide/'],
  ['जनवरी 2027 credit card rewards बदलाव', '/guides/credit-card-changes-january-2027-hindi-guide/'],
  ['PPF rate बढ़ेगा? Small savings फैसला', '/guides/small-savings-rates-january-2027-ppf-hindi-guide/'],
  ['Aadhaar email मुफ्त बदलने की आखिरी तारीख', '/guides/aadhaar-free-email-update-31-december-hindi-guide/'],
  ['Loan के साथ insurance थोपना बंद', '/guides/loan-insurance-mis-selling-rbi-2027-hindi-guide/'],
  ['Recovery agent call का समय तय', '/guides/recovery-agent-rules-january-2027-hindi-guide/'],
  ['31 दिसंबर GSTR-9 किसे भरना है?', '/guides/gstr-9-9c-31-december-2026-hindi-guide/'],
];

const CALCULATORS: [string, string][] = [
  ['SIP Calculator', '/calculators/sip-calculator'],
  ['EMI Calculator', '/calculators/emi-calculator'],
  ['Income Tax Calculator', '/calculators/income-tax-calculator'],
  ['PPF Calculator', '/calculators/ppf-calculator'],
  ['FD Calculator', '/calculators/fd-calculator'],
  ['GST Calculator', '/gst-tools/gst-calculator'],
];

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('hi-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}


function categorize(slug: string, title: string): string {
  const t = `${slug} ${title}`.toLowerCase();
  if (/pm-kisan|pmkisan|kisan|ladli|ladki-bahin|yojana/.test(t)) return 'kisan';
  if (/8th-pay|\bda\b|da-|fitment|pension|salary|vetan|arrear|cpi/.test(t)) return 'da';
  if (/sona|sone|chandi|gold|silver|hallmark/.test(t)) return 'sona';
  if (/mudra|gst|dukaan|business|udyam|pmegp|export|rodtep|msme/.test(t)) return 'business';
  if (/bank|upi|rtgs|neft|rbi|loan|emi|credit-card|fd\b|ppf|sip|tax|itr|insurance|dicgc/.test(t)) return 'bank';
  return 'anya';
}

const excerpt = (s: string, n = 90) => {
  if (!s || s.length <= n) return s || '';
  const cut = s.slice(0, n);
  const at = cut.lastIndexOf(' ');
  return (at > 0 ? cut.slice(0, at) : cut).trimEnd() + '…';
};

const sortedGuides: GuideCard[] = [...guides]
  .sort((a, b) => +new Date(b.published_at) - +new Date(a.published_at))
  .map((g) => ({
    slug: g.slug,
    title: g.title,
    desc: excerpt(g.meta_description),
    date: g.published_at,
    dateLabel: fmtDate(g.published_at),
    cat: categorize(g.slug, g.title),
    image: g.image === `/images/guides/${g.slug}.svg` ? undefined : g.image,
    imageAlt: g.image_alt,
  }));

export default function GuidesIndexPage() {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITLE,
    description: DESCRIPTION,
    url: 'https://moneycal.in/guides/',
    inLanguage: 'hi-IN',
    isPartOf: { '@type': 'WebSite', name: 'MoneyCal', url: 'https://moneycal.in' },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: guides.length,
      itemListElement: sortedGuides.slice(0, 20).map((g, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `https://moneycal.in/guides/${g.slug}/`,
        name: g.title,
      })),
    },
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <p className="text-[11px] font-black uppercase tracking-[0.25em] text-blue-600">MoneyCal · रोज़ अपडेट</p>
      <h1 className="mt-2 text-3xl font-black leading-tight text-slate-950 sm:text-4xl">पैसा ख़बर, simple Hindi में</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
        RBI, SEBI, tax, bank, SIP और sarkari yojana की हर बड़ी ख़बर — बिना jargon, official sources और
        तारीख के साथ, और हर ख़बर के साथ free calculator ताकि असर आपकी जेब पर तुरंत हिसाब हो सके।
        हर guide में facts checked की तारीख दी है; नियम लागू है या प्रस्ताव है, यह साफ लिखा है।
      </p>

      {new Date() <= new Date(DEADLINE_EXPIRES_AT + 'T23:59:59+05:30') && (
      <section aria-label="Saal ke aakhir ki zaroori taarikhen" className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="text-lg font-black text-slate-950">31 दिसंबर – 1 जनवरी: ये तारीखें miss मत करो</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {DEADLINE_CLUSTER.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full border border-amber-300 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-700">
              {label}
            </Link>
          ))}
        </div>
      </section>
      )}

      {guides.length === 0 ? (
        <p className="mt-8 text-slate-500">New guides are being reviewed. Meanwhile, try our <Link href="/calculators/" className="text-blue-700 underline">calculators</Link>.</p>
      ) : (
        <GuidesList items={sortedGuides} />
      )}

      <section aria-label="Free calculators" className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <h2 className="text-lg font-black text-slate-950">ख़बर पढ़ी, अब हिसाब करो — free calculators</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {CALCULATORS.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full bg-blue-600 px-4 py-1.5 text-[13px] font-bold text-white transition hover:bg-blue-700">
              {label}
            </Link>
          ))}
        </div>
        <p className="mt-3 text-xs text-slate-500">Calculator results estimates हैं, financial advice नहीं। Rates हर guide में तारीख के साथ दिए हैं।</p>
      </section>
    </main>
  );
}
