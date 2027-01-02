"use client";
import Link from 'next/link';
import React, { useMemo, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { loadGovSchemesData } from '@/data/lazyGovSchemesData';

/**
 * Scheme post — guide-post layout (same structure as /guides/[slug]/):
 * breadcrumb → category/status pills → H1 → date/author meta → 16:9 thumbnail →
 * summary box → quick-facts → TOC → clean body → आवेदन steps → दस्तावेज़ →
 * FAQ → related calculators → related schemes → official source + disclaimer.
 * One component renders every scheme post, so all posts share this structure.
 */

const clean = (s: string) => (s || '').replace(/\s*2025\s*/g, ' ').replace(/\s+/g, ' ').trim();
const statusLabel: Record<string, string> = {
  active: 'चालू योजना (Active)',
  upcoming: 'आगामी योजना',
  past: 'पुरानी योजना',
  future: 'आगामी योजना',
};


const renderInline = (text: unknown): React.ReactNode => {
  const value = String(text ?? '');
  const parts = value.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    return href.startsWith('/') ? (
      <Link key={i} href={href}>{label}</Link>
    ) : (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
    );
  });
};

const GovernmentSchemePost: React.FC<{ initialScheme?: any; related?: any[] }> = ({ initialScheme, related }) => {
  const { slug } = useParams<{ slug: string }>() || {};
  const navigate = useRouter();
  const [scheme, setScheme] = useState<any>(initialScheme ?? null);
  const [relatedSchemes, setRelatedSchemes] = useState<any[]>(related ?? []);
  const [loading, setLoading] = useState(!initialScheme);
  const [kishorLoanAmount, setKishorLoanAmount] = useState<number>(200000);
  const [kishorTenure, setKishorTenure] = useState<number>(48);
  const [kishorRate, setKishorRate] = useState<number>(10);

  useEffect(() => {
    if (initialScheme) return;
    (async () => {
      const { schemes } = await loadGovSchemesData();
      const current = schemes.find((s: any) => s.slug === slug);
      setScheme(current ? { ...current, coverImage: `https://moneycal.in/government-schemes/${current.slug}/opengraph-image` } : current);
      if (current) {
        setRelatedSchemes(
          schemes
            .filter((s: any) => s.slug !== slug && s.category === current.category)
            .slice(0, 3)
            .map((s: any) => ({ ...s, coverImage: `https://moneycal.in/government-schemes/${s.slug}/opengraph-image` }))
        );
      }
      setLoading(false);
    })();
  }, [slug, initialScheme]);

  const toc = useMemo(
    () =>
      ((scheme?.content || []) as any[])
        .map((section: any, idx: number) =>
          section.type === 'heading' || section.type === 'subheading'
            ? { idx, text: section.content as string }
            : null
        )
        .filter(Boolean) as { idx: number; text: string }[],
    [scheme]
  );

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center text-slate-600">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        योजना की जानकारी लोड हो रही है…
      </div>
    );
  }

  if (!scheme) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="mb-4 text-2xl font-bold text-slate-900">Scheme Not Found</h1>
        <button
          onClick={() => navigate.push('/schemes/')}
          className="rounded-lg bg-blue-700 px-6 py-2 text-white hover:bg-blue-800"
        >
          सभी योजनाएँ देखें
        </button>
      </div>
    );
  }

  const title = clean(scheme.titleHindi || scheme.title);
  const summary = clean(scheme.excerptHindi || scheme.excerpt || '');
  const url = `https://moneycal.in/government-schemes/${scheme.slug}/`;
  const shareText = encodeURIComponent(title);
  const shareUrl = encodeURIComponent(url);
  const updated = scheme.lastUpdated || '2026-12-25';
  // Discover card rule (same as guides): 3-bullet highlights under the headline,
  // before the image — benefit, who gets it, how to apply, from the scheme's own
  // data only; fall back to summary sentences, never invent a fact.
  const highlights = [
    scheme.benefits?.[0] ? `मुख्य लाभ: ${clean(scheme.benefits[0])}` : '',
    scheme.eligibility?.[0]
      ? `किसे मिलेगा: ${clean(scheme.eligibility[0])}`
      : scheme.targetAudience?.length
        ? `किसके लिए: ${scheme.targetAudience.join(', ')}`
        : '',
    scheme.applicationProcess?.[0]
      ? `आवेदन: ${clean(scheme.applicationProcess[0])}`
      : scheme.documents?.length
        ? `दस्तावेज़: ${scheme.documents.slice(0, 4).join(', ')}`
        : '',
    ...summary.split(/(?<=।|\.)\s+/).filter(Boolean),
  ]
    .filter((h, i, a) => h && a.indexOf(h) === i)
    .slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 text-slate-800" lang="hi-IN">
      {/* Breadcrumb — same as guide posts */}
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
        <Link href="/" className="hover:underline">Home</Link> /{' '}
        <Link href="/schemes/" className="hover:underline">Sarkari Yojana</Link>
        {scheme.categoryHindi ? (
          <> / <span>{scheme.categoryHindi}</span></>
        ) : null}
      </nav>

      <div className="mb-4 flex flex-wrap gap-2">
        {scheme.categoryHindi && (
          <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            {scheme.categoryHindi}
          </span>
        )}
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold text-white ${
            scheme.status === 'active' ? 'bg-green-600' : 'bg-slate-500'
          }`}
        >
          {statusLabel[scheme.status] || scheme.status}
        </span>
      </div>

      <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-4xl">{title}</h1>
      <div className="mt-4 flex items-center gap-3">
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white">HR</span>
        <p className="text-sm text-slate-500">
          लेखक <Link href="/author/harsh-raj/" rel="author" className="font-semibold text-slate-700 underline">Harsh Raj</Link> (Founder &amp; Editor)
          <span className="block">अपडेट {new Date(updated).toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })} IST · पात्रता, लाभ और आवेदन की पूरी Hindi guide</span>
        </p>
      </div>
      {highlights.length > 0 && (
        <section aria-label="मुख्य बातें" className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-blue-800">मुख्य बातें</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base leading-relaxed text-slate-800">
            {highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </section>
      )}

      {/* Topic thumbnail 16:9 — same as guide hero image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={scheme.coverImage || `https://moneycal.in/government-schemes/${scheme.slug}/opengraph-image`}
        alt={`${title} — पात्रता, लाभ, आवेदन`}
        width={1200}
        height={675}
        fetchPriority="high"
        className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover"
      />

      {/* Summary box — same as guide summary_answer */}
      {summary && (
        <p className="mt-6 rounded-lg border-l-4 border-blue-600 bg-blue-50 p-4 text-base leading-relaxed">
          {summary}
        </p>
      )}

      {/* Quick facts */}
      <section aria-label="योजना की मुख्य जानकारी" className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
        <h2 className="mb-4 text-lg font-bold text-slate-900">एक नज़र में: लाभ, पात्रता और आवेदन</h2>
        <dl className="grid gap-4 text-[15px] leading-relaxed text-slate-700 sm:grid-cols-2">
          <div>
            <dt className="font-bold text-slate-900">मुख्य लाभ</dt>
            <dd>{scheme.benefits?.[0] || 'पूरी जानकारी नीचे guide में है'}</dd>
          </div>
          <div>
            <dt className="font-bold text-slate-900">किसे मिलेगा</dt>
            <dd>{scheme.eligibility?.[0] || scheme.targetAudience?.join(', ') || 'पात्रता नीचे देखें'}</dd>
          </div>
          <div>
            <dt className="font-bold text-slate-900">स्थिति</dt>
            <dd>{statusLabel[scheme.status] || scheme.status} · अपडेट: {updated}</dd>
          </div>
          <div>
            <dt className="font-bold text-slate-900">Official website</dt>
            <dd>
              {scheme.officialWebsite ? (
                <a className="break-all text-blue-700 underline" href={scheme.officialWebsite} target="_blank" rel="noopener noreferrer">
                  {scheme.officialWebsite}
                </a>
              ) : (
                'सरकारी portal पर पुष्टि करें'
              )}
              {scheme.helpline ? ` · Helpline: ${scheme.helpline}` : ''}
            </dd>
          </div>
          {scheme.budget && (
            <div>
              <dt className="font-bold text-slate-900">Budget</dt>
              <dd>{scheme.budget}</dd>
            </div>
          )}
          {scheme.beneficiaries && (
            <div>
              <dt className="font-bold text-slate-900">लाभार्थी</dt>
              <dd>{scheme.beneficiaries}</dd>
            </div>
          )}
        </dl>
      </section>

      {/* Share row */}
      <div className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
        <a className="rounded-full border border-green-200 bg-green-50 px-4 py-2 text-green-700" href={`https://wa.me/?text=${shareText}%20${shareUrl}`} target="_blank" rel="noopener noreferrer">WhatsApp पर भेजें</a>
        <a className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sky-700" href={`https://t.me/share/url?url=${shareUrl}&text=${shareText}`} target="_blank" rel="noopener noreferrer">Telegram पर भेजें</a>
        <a className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700" href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`} target="_blank" rel="noopener noreferrer">X पर share करें</a>
      </div>

      {/* Special calculators kept inline */}
      {slug === 'calculate-mudra-kishor-loan-repayments-moneycal' && (
        <section className="mt-10 rounded-2xl bg-slate-50 p-5 sm:p-6">
          <h2 className="mb-4 text-xl font-bold text-slate-900">Quick EMI Preview</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="text-sm font-semibold text-slate-700">
              Loan Amount (₹)
              <input type="number" min={50000} max={500000} value={kishorLoanAmount} onChange={(e) => setKishorLoanAmount(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2" />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Tenure (months)
              <input type="number" min={12} max={84} value={kishorTenure} onChange={(e) => setKishorTenure(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2" />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Rate: {kishorRate.toFixed(1)}%
              <input type="range" min={8.5} max={12} step={0.1} value={kishorRate} onChange={(e) => setKishorRate(Number(e.target.value))} className="mt-3 w-full" />
            </label>
          </div>
          <KishorEMIPanel amount={kishorLoanAmount} tenure={kishorTenure} rate={kishorRate} />
        </section>
      )}
      {slug === 'mahila-samman-savings-benefit-moneycal-planner' && (
        <section className="mt-10 rounded-2xl bg-sky-50 p-5 sm:p-6">
          <h2 className="mb-4 text-xl font-bold text-sky-900">Mahila Samman Calculator</h2>
          <MahilaCalculator />
        </section>
      )}

      {/* Table of contents */}
      {toc.length > 2 && (
        <nav aria-label="मुख्य विषय" className="mt-10 rounded-2xl bg-slate-50 p-5">
          <h2 className="mb-3 font-bold text-slate-900">इस guide में क्या है</h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-[15px]">
            {toc.map((item) => (
              <li key={item.idx}>
                <a href={`#section-${item.idx}`} className="text-blue-700 hover:underline">{item.text}</a>
              </li>
            ))}
            {scheme.faqSchema?.length > 0 && (
              <li><a href="#faq" className="text-blue-700 hover:underline">अक्सर पूछे जाने वाले सवाल</a></li>
            )}
          </ol>
        </nav>
      )}

      {/* Body — guide typography */}
      <div className="mt-8 space-y-4 leading-relaxed [&_a]:text-blue-700 [&_a]:underline">
        {(scheme.content || []).map((section: any, idx: number) => {
          switch (section.type) {
            case 'heading':
              return <h2 id={`section-${idx}`} key={idx} className="mt-10 scroll-mt-24 text-2xl font-semibold text-slate-900">{section.content}</h2>;
            case 'subheading':
              return <h3 id={`section-${idx}`} key={idx} className="mt-6 scroll-mt-24 text-xl font-semibold text-slate-900">{section.content}</h3>;
            case 'paragraph':
              return <p key={idx}>{renderInline(section.content)}</p>;
            case 'highlight':
              return (
                <div key={idx} className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
                  <p className="font-bold text-slate-900">{renderInline(section.content)}</p>
                  {section.items && (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5">
                      {section.items.map((item: any, i: number) => <li key={i}>{renderInline(item)}</li>)}
                    </ul>
                  )}
                </div>
              );
            case 'list':
              return (
                <ul key={idx} className="list-disc space-y-1.5 pl-6">
                  {section.items?.map((item: any, i: number) => <li key={i}>{renderInline(item)}</li>)}
                </ul>
              );
            case 'image':
              return (
                <figure key={idx}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={section.url} alt={section.caption || title} loading="lazy" className="w-full rounded-2xl" />
                  {section.caption && <figcaption className="mt-2 text-center text-sm italic text-slate-500">{section.caption}</figcaption>}
                </figure>
              );
            case 'quote':
              return (
                <blockquote key={idx} className="rounded-r-lg border-l-4 border-blue-600 bg-slate-50 p-4 italic">
                  “{renderInline(section.content)}”
                  {section.author && <footer className="mt-2 text-sm font-semibold not-italic text-blue-700">— {section.author}</footer>}
                </blockquote>
              );
            case 'table':
              return (
                <div key={idx} className="overflow-x-auto">
                  <table className="w-full border-collapse text-[15px]">
                    <thead>
                      <tr>
                        {section.tableData?.headers.map((header: any, i: number) => (
                          <th key={i} className="border bg-slate-100 p-2 text-left font-semibold">{renderInline(header)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.tableData?.rows.map((row: any, i: number) => (
                        <tr key={i} className="odd:bg-white even:bg-slate-50">
                          {row.map((cell: any, j: number) => (
                            <td key={j} className="border p-2">{renderInline(cell)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            default:
              return null;
          }
        })}
      </div>

      {/* आवेदन steps + दस्तावेज़ — structured guide sections */}
      {scheme.applicationProcess?.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">आवेदन कैसे करें — step by step</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed">
            {scheme.applicationProcess.map((step: string, i: number) => <li key={i}>{step}</li>)}
          </ol>
          {scheme.officialWebsite && (
            <a href={scheme.officialWebsite} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block rounded-xl bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800">
              Official website पर आवेदन करें →
            </a>
          )}
        </section>
      )}
      {scheme.documents?.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-slate-900">कौन से दस्तावेज़ लगेंगे</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {scheme.documents.map((doc: string, i: number) => (
              <li key={i} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium">{doc}</li>
            ))}
          </ul>
        </section>
      )}

      {/* FAQ accordion */}
      {scheme.faqSchema?.length > 0 && (
        <section id="faq" className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-semibold text-slate-900">अक्सर पूछे जाने वाले सवाल (FAQs)</h2>
          <div className="mt-4 space-y-3">
            {scheme.faqSchema.map((faq: any, idx: number) => (
              <details key={idx} className="rounded-2xl border border-slate-200 bg-white p-4 open:bg-blue-50/40">
                <summary className="cursor-pointer font-bold text-slate-900">{faq.question}</summary>
                <p className="mt-2 leading-relaxed text-slate-700">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Related calculators — same block as guide posts */}
      <section className="mt-12 rounded-2xl bg-slate-50 p-5">
        <h2 className="font-semibold">Related calculators — apne numbers khud check karo</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
          {[
            { label: 'EMI calculator', href: '/calculators/emi-calculator/' },
            { label: 'SIP calculator', href: '/calculators/sip-calculator/' },
            { label: 'PPF calculator', href: '/calculators/ppf-calculator/' },
          ].map((r) => (
            <li key={r.href}>
              <Link className="block rounded-xl border bg-white px-4 py-3 font-semibold text-blue-700 hover:underline" href={r.href}>{r.label} →</Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm">
          <Link className="text-blue-700 underline" href="/schemes/">सभी सरकारी योजनाएँ</Link> ·{' '}
          <Link className="text-blue-700 underline" href="/jobs/">Sarkari Jobs</Link> ·{' '}
          <Link className="text-blue-700 underline" href="/rates/">आज के Rates</Link> ·{' '}
          <Link className="text-blue-700 underline" href="/guides/">ताज़ा Finance ख़बरें</Link>
        </p>
      </section>

      {/* Related schemes */}
      {relatedSchemes.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">संबंधित योजनाएं</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {relatedSchemes.map((rel: any) => (
              <Link
                key={rel.slug}
                href={`/government-schemes/${rel.slug}/`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-md"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={rel.coverImage} alt={clean(rel.titleHindi || rel.title)} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                <div className="p-4">
                  <h3 className="line-clamp-2 font-bold leading-snug text-slate-900 group-hover:text-blue-700">
                    {clean(rel.titleHindi || rel.title)}
                  </h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{rel.categoryHindi}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Official source + disclaimer — same footer as guide posts */}
      <section className="mt-12 border-t pt-6 text-sm text-slate-600">
        <h2 className="mb-2 font-semibold text-slate-800">Official source</h2>
        {scheme.officialWebsite ? (
          <p>
            <a href={scheme.officialWebsite} target="_blank" rel="noopener noreferrer" className="break-all text-blue-700 underline">
              {scheme.officialWebsite}
            </a>
            {scheme.helpline ? ` · Helpline: ${scheme.helpline}` : ''}
          </p>
        ) : (
          <p>आवेदन से पहले संबंधित सरकारी विभाग के official portal पर ताज़ा नियम check करें।</p>
        )}
        <p className="mt-4 leading-relaxed">
          Disclaimer: यह जानकारी समझाने के लिए है, सरकारी सूचना नहीं है। आवेदन से पहले official website पर ताज़ा
          नियम, तारीख और पात्रता ज़रूर check करें। किसी agent को पैसे न दें। Read our{' '}
          <Link href="/editorial-policy/" className="text-blue-700 underline">editorial policy</Link>.
        </p>
      </section>
    </article>
  );
};

function KishorEMIPanel({ amount, tenure, rate }: { amount: number; tenure: number; rate: number }) {
  const r = rate / 1200;
  const pow = Math.pow(1 + r, tenure);
  const emi = r === 0 ? amount / tenure : (amount * r * pow) / (pow - 1);
  const total = emi * tenure;
  const interest = Math.max(0, total - amount);
  const cells: [string, number][] = [
    ['Monthly EMI', emi],
    ['Total Interest', interest],
    ['Total Payment', total],
  ];
  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-3">
      {cells.map(([label, value]) => (
        <div key={label} className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <div className="text-sm text-slate-600">{label}</div>
          <div className="text-xl font-bold text-blue-800">₹{Math.round(value).toLocaleString('en-IN')}</div>
        </div>
      ))}
    </div>
  );
}

function MahilaCalculator() {
  const [amount, setAmount] = useState<number>(100000);
  const [rate, setRate] = useState<number>(7.5);
  const [years, setYears] = useState<number>(2);
  const interest = amount * (rate / 100) * years;
  const maturity = amount + interest;
  const cells: [string, string][] = [
    ['Total Interest', `₹${Math.round(interest).toLocaleString('en-IN')}`],
    ['Maturity Value', `₹${Math.round(maturity).toLocaleString('en-IN')}`],
    ['Effective Annual Return', `${rate.toFixed(2)}%`],
  ];
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-sm font-semibold text-slate-700">
          Deposit Amount (₹)
          <input type="number" min={1000} max={200000} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Interest Rate: {rate.toFixed(1)}%
          <input type="range" min={6} max={9} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="mt-3 w-full" />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Tenure (years)
          <input type="number" min={1} max={3} value={years} onChange={(e) => setYears(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {cells.map(([label, value]) => (
          <div key={label} className="rounded-xl border border-sky-100 bg-white p-4">
            <div className="text-sm text-slate-600">{label}</div>
            <div className="text-xl font-bold text-sky-800">{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GovernmentSchemePost;
