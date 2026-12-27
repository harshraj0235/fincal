import { ImageResponse } from 'next/og';

// Google Discover prefers a large, relevant, non-text-heavy image.
// Keep only small branding + a large topic symbol; the headline lives in the card title.
export function discoverSymbol(slug: string): string {
  if (/gold|sona/.test(slug)) return 'Au';
  if (/silver|chandi/.test(slug)) return 'Ag';
  if (/petrol|diesel|lpg|gas/.test(slug)) return '⛽';
  if (/tax|itr|gst/.test(slug)) return '%';
  if (/sip|mutual|stock|market|sebi|ipo/.test(slug)) return '↗';
  if (/loan|emi|credit-card|bank|upi/.test(slug)) return '₹';
  if (/pension|nps|epfo|pf-|gratuity/.test(slug)) return '₹';
  if (/kisan|scheme|yojana/.test(slug)) return '₹';
  return '₹';
}

export function discoverColors(slug: string): [string, string] {
  if (/gold|silver|sona|chandi/.test(slug)) return ['#713f12', '#d97706'];
  if (/tax|itr|gst/.test(slug)) return ['#7c2d12', '#ea580c'];
  if (/sip|mutual|stock|sebi|ipo/.test(slug)) return ['#052e16', '#16a34a'];
  if (/loan|emi|credit|fraud/.test(slug)) return ['#7f1d1d', '#dc2626'];
  if (/pension|nps|epfo/.test(slug)) return ['#581c87', '#9333ea'];
  return ['#0f2a5c', '#2563eb'];
}

export async function renderDiscoverImage(slug: string, label: string, headline?: string) {
  const clean = (headline || '').replace(/\|.*$/, '').trim();
  const keyNumber = clean.match(/₹[\d,\.]+\s*(?:लाख|करोड़|हज़ार|हजार)?|\$[\d,\.]+\s*(?:Billion|billion)?|[\d,\.]+%/)?.[0];
  const shortHeadline = clean.length > 58 ? clean.slice(0, 57).trim() + '…' : clean;
  const [from, to] = discoverColors(slug);
  const symbol = discoverSymbol(slug);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`, color: 'white', fontFamily: 'Noto Sans Devanagari, sans-serif', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: -140, top: -180, width: 560, height: 560, borderRadius: 999, background: 'rgba(255,255,255,0.14)', display: 'flex' }} />
        <div style={{ position: 'absolute', right: 120, bottom: -220, width: 460, height: 460, borderRadius: 999, background: 'rgba(255,255,255,0.10)', display: 'flex' }} />
        <div style={{ position: 'absolute', left: 64, top: 52, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: 2 }}>MoneyCal.in</div>
          <div style={{ fontSize: 27, fontWeight: 700, background: 'rgba(255,255,255,0.20)', padding: '10px 24px', borderRadius: 999 }}>{label}</div>
        </div>
        <div style={{ position: 'absolute', right: 150, top: 120, width: 380, height: 380, borderRadius: 999, background: '#facc15', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 190, fontWeight: 900, color: '#713f12' }}>{symbol}</div>
        {shortHeadline ? <div style={{ position: 'absolute', left: 64, top: 190, width: 640, display: 'flex', flexDirection: 'column', gap: 16 }}><div style={{ fontSize: 54, lineHeight: 1.15, fontWeight: 900 }}>{shortHeadline}</div>{keyNumber ? <div style={{ fontSize: 40, fontWeight: 900, color: '#fde68a' }}>{keyNumber}</div> : null}</div> : null}
        <div style={{ position: 'absolute', left: 64, bottom: 64, display: 'flex', alignItems: 'flex-end', gap: 18 }}>
          {[70, 120, 180, 260].map((h) => (
            <div key={h} style={{ width: 72, height: h, borderRadius: 14, background: 'rgba(255,255,255,0.88)', display: 'flex' }} />
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 675, fonts: await loadDevanagariFont() },
  );
}

async function loadDevanagariFont() {
  try {
    const css = await (await fetch('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@700&display=swap', { headers: { 'User-Agent': 'Mozilla/5.0' } })).text();
    const url = css.match(/url\((https:[^)]+)\)/)?.[1];
    if (!url) return undefined;
    const data = await (await fetch(url)).arrayBuffer();
    return [{ name: 'Noto Sans Devanagari', data, weight: 700 as const, style: 'normal' as const }];
  } catch { return undefined; }
}
