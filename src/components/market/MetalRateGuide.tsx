import Link from 'next/link';
import type { CityConfig } from '@/data/market/marketData';
import { INDIAN_CITIES } from '@/data/market/marketData';
import JewelleryPriceCalculator from './JewelleryPriceCalculator';

const SITE = 'https://moneycal.in';

/**
 * Gold and silver rate pages. MoneyCal has no licensed live price feed, so these pages show no prices: they explain how
 * the day's rate is set, where to check the official benchmark, and how to turn a jeweller's quote into a bill.
 */
export default function MetalRateGuide({ metal, city }: { metal: 'gold' | 'silver'; city?: CityConfig }) {
  const Metal = metal === 'gold' ? 'Gold' : 'Silver';
  const hindi = metal === 'gold' ? 'सोने' : 'चांदी';
  const place = city ? city.name : 'India';
  const path = city ? `/${metal === 'gold' ? city.slug : city.slug.replace('gold-rate', 'silver-rate')}/` : metal === 'gold' ? '/gold-rate/' : '/silver-rate/';
  const faqs = [
    {
      q: `Why does MoneyCal not show today's ${metal} price for ${place}?`,
      a: `We do not have a licensed live price feed, and a wrong price is worse than none. Check the day's benchmark from the India Bullion and Jewellers Association (IBJA) and the rate your jeweller quotes, then use the calculator on this page for the final bill.`,
    },
    {
      q: `Why is the ${metal} rate different in ${city ? city.name : 'each city'}?`,
      a: `The international price and the rupee set the base. Import duty is the same nationwide; differences between cities come from transport, local demand and the daily rate each local jewellers' association sets.`,
    },
    {
      q: 'How much GST is charged on jewellery?',
      a: 'GST is 3% of the value when you buy jewellery from a jeweller, and it applies to the making charge too because the jewellery is sold as one item.',
    },
    ...(metal === 'gold'
      ? [{ q: 'What do 24K, 22K and 18K mean?', a: 'They are purity grades. The BIS hallmark shows fineness in parts per 1,000: 999 for 24K, 916 for 22K and 750 for 18K. Most jewellery is 22K; coins and bars are usually 24K.' }]
      : []),
  ];
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Gold and silver rates', item: `${SITE}/gold-rate/` },
        ...(city ? [{ '@type': 'ListItem', position: 3, name: `${Metal} rate in ${city.name}`, item: `${SITE}${path}` }] : []),
      ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  return (
    <main className="max-w-4xl mx-auto px-4 py-8 text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-4">
        <Link href="/" className="hover:underline">Home</Link> › {city ? <><Link href="/gold-rate/" className="hover:underline">Gold and silver rates</Link> › <span>{place}</span></> : <span>Gold and silver rates</span>}
      </nav>
      <h1 className="text-3xl font-bold mb-2">{Metal} rate in {place} today: how it&apos;s set and what you&apos;ll pay</h1>
      <p className="text-slate-600 mb-6">{city ? `${city.hindiName} में आज ${hindi} का भाव` : `आज ${hindi} का भाव`}: कैसे तय होता है और बिल कैसे जोड़ें</p>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 mb-8 text-sm">
        MoneyCal does not show a live {metal} price: we have no licensed feed, and an estimate could mislead you. For today&apos;s benchmark, see the
        rates published by the India Bullion and Jewellers Association (ibjarates.com), then ask your jeweller for their rate.
      </div>

      <h2 className="text-2xl font-semibold mb-3">Work out your bill</h2>
      <p className="mb-4">Enter the rate your jeweller quotes for the purity you are buying. The calculator adds the making charge and 3% GST.</p>
      <div className="mb-10"><JewelleryPriceCalculator metal={metal} /></div>

      <h2 className="text-2xl font-semibold mb-3">How the {metal} rate{city ? ` in ${city.name}` : ''} is set</h2>
      <ol className="list-decimal pl-6 space-y-2 mb-8">
        <li>The international price (in US dollars per troy ounce) and the rupee–dollar exchange rate set the base.</li>
        <li>Import duty and other levies are added; these are the same across India.</li>
        <li>Bullion dealers and jewellers&apos; associations publish a daily rate{city ? ` for ${city.name}` : ''}, which can differ a little from city to city.</li>
        <li>Your jeweller adds a making charge and 3% GST on the total.</li>
      </ol>

      {metal === 'gold' && (
        <>
          <h2 className="text-2xl font-semibold mb-3">Check before you buy</h2>
          <ul className="list-disc pl-6 space-y-2 mb-8">
            <li>Look for the BIS hallmark and its six-character HUID code; you can verify it in the BIS CARE app.</li>
            <li>Ask for the making charge in writing, as a % or per gram, and compare it across shops: it varies far more than the gold rate.</li>
            <li>The bill should show weight, purity, rate, making charge and GST separately.</li>
          </ul>
        </>
      )}

      <h2 className="text-2xl font-semibold mb-3">Questions</h2>
      <div className="space-y-4 mb-10">
        {faqs.map((f) => (<div key={f.q}><h3 className="font-semibold">{f.q}</h3><p>{f.a}</p></div>))}
      </div>

      <h2 className="text-2xl font-semibold mb-3">{Metal} rate guides for other cities</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm mb-6">
        {INDIAN_CITIES.filter((c) => c.slug !== city?.slug).map((c) => (
          <li key={c.slug}><Link className="text-blue-700 hover:underline" href={`/${metal === 'gold' ? c.slug : c.slug.replace('gold-rate', 'silver-rate')}/`}>{c.name}</Link></li>
        ))}
      </ul>
      <p className="text-sm"><Link className="text-blue-700 hover:underline" href="/gold-tools/">Gold calculators</Link> · <Link className="text-blue-700 hover:underline" href={metal === 'gold' ? '/silver-rate-mumbai-today/' : '/gold-rate-mumbai-today/'}>{metal === 'gold' ? 'Silver' : 'Gold'} rate guide</Link></p>
    </main>
  );
}
