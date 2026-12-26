import { ImageResponse } from 'next/og';
import { guides, getGuide } from '@/data/guides';

// Per-guide 1200x675 PNG for Google Discover / social sharing, generated at build time.
// Visible thumbnails are topic SVGs in public/images/guides/; this raster version exists
// because sharing surfaces do not reliably render SVG. og_title is Hinglish (ASCII) so
// the default OG font never produces tofu for Devanagari.
export const alt = 'MoneyCal.in finance guide';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';
export const dynamicParams = false;

export async function generateStaticParams() {
  return guides.length ? guides.map((g) => ({ slug: g.slug })) : [{ slug: '_none' }];
}

const PALETTES: Record<string, [string, string]> = {
  tax: ['#7c2d12', '#ea580c'],
  ipo: ['#14532d', '#16a34a'],
  salary: ['#1e3a8a', '#2563eb'],
  pension: ['#581c87', '#9333ea'],
  pf: ['#134e4a', '#0d9488'],
  sip: ['#052e16', '#65a30d'],
  loan: ['#7f1d1d', '#dc2626'],
  gold: ['#713f12', '#eab308'],
  default: ['#020617', '#0369a1'],
};

function paletteFor(slug: string): [string, string] {
  if (/itr|tax|ppf|elss/.test(slug)) return PALETTES.tax;
  if (/ipo/.test(slug)) return PALETTES.ipo;
  if (/pay-commission|salary/.test(slug)) return PALETTES.salary;
  if (/nps|pension/.test(slug)) return PALETTES.pension;
  if (/epfo|pf-/.test(slug)) return PALETTES.pf;
  if (/sip/.test(slug)) return PALETTES.sip;
  if (/loan|emi|repo/.test(slug)) return PALETTES.loan;
  if (/gold|silver/.test(slug)) return PALETTES.gold;
  if (/gst|gstr/.test(slug)) return PALETTES.tax;
  if (/upi|psu-bank|small-savings/.test(slug)) return PALETTES.salary;
  if (/fraud|credit-card|recovery-agent|mis-selling/.test(slug)) return PALETTES.loan;
  if (/fast-ds|nominees/.test(slug)) return PALETTES.salary;
  if (/kisan|fd-rates/.test(slug)) return PALETTES.pf;
  if (/fastag|failed-upi|motor-insurance/.test(slug)) return PALETTES.loan;
  if (/sebi-kyc|aadhaar/.test(slug)) return PALETTES.salary;
  if (/nps-pop/.test(slug)) return PALETTES.pension;
  if (/treasury-bill/.test(slug)) return PALETTES.pf;
  if (/upi-mdr|bank-holiday/.test(slug)) return PALETTES.salary;
  if (/micro-enterprise|liquidity-deficit/.test(slug)) return PALETTES.gold;
  if (/epfo-vishwas|state-government-securities/.test(slug)) return PALETTES.pf;
  if (/sebi-pan-freeze|stock-market-holiday/.test(slug)) return PALETTES.pension;
  if (/upi-lite|shop-qr|whatsapp-sim/.test(slug)) return PALETTES.salary;
  if (/sebi-celebrity/.test(slug)) return PALETTES.pension;
  if (/mca-aoc|rodtep/.test(slug)) return PALETTES.tax;
  if (/sbi-rupay|bobcard/.test(slug)) return PALETTES.loan;
  return PALETTES.default;
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  const title = guide?.og_title || 'MoneyCal Finance Guide';
  const [from, to] = paletteFor(slug);
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 64,
          background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: 2 }}>MoneyCal.in</div>
          <div style={{ fontSize: 26, fontWeight: 700, background: 'rgba(255,255,255,0.18)', padding: '10px 22px', borderRadius: 999 }}>
            Hindi Finance Guide
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1.12 }}>{title}</div>
          <div style={{ fontSize: 30, opacity: 0.92 }}>Paisa, simple language mein — calculators ke saath</div>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{ width: 90, height: 14 + i * 18, background: 'rgba(255,255,255,0.85)', borderRadius: 6, alignSelf: 'flex-end' }} />
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
