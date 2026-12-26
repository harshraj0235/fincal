import { ImageResponse } from 'next/og';

// Site-wide OG image with the MoneyCal logo (M + green growth arrow).
// Generated at build time as PNG because sharing surfaces do not render SVG.
export const dynamic = 'force-static';
export const alt = 'MoneyCal.in — Paisa + Naukri, ek hi jagah';
export const size = { width: 1200, height: 675 };
export const contentType = 'image/png';

const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b2a5b"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs><rect width="512" height="512" rx="112" fill="url(#b)"/><path d="M116 384 V160 L256 300" fill="none" stroke="#ffffff" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="M256 300 L382 158" fill="none" stroke="#22c55e" stroke-width="58" stroke-linecap="round"/><path d="M318 140 H396 V218" fill="none" stroke="#22c55e" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/><path d="M396 384 V268" fill="none" stroke="#ffffff" stroke-width="58" stroke-linecap="round"/></svg>`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          background: 'linear-gradient(135deg, #0b2a5b 0%, #2563eb 100%)',
          padding: '0 90px',
          fontFamily: 'sans-serif',
        }}
      >
        <img
          src={`data:image/svg+xml;utf8,${encodeURIComponent(LOGO_SVG)}`}
          width={260}
          height={260}
          alt=""
        />
        <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 50 }}>
          <div style={{ display: 'flex', fontSize: 96, fontWeight: 800, color: '#ffffff' }}>
            MoneyCal<span style={{ color: '#22c55e' }}>.in</span>
          </div>
          <div style={{ fontSize: 42, fontWeight: 700, color: '#bfdbfe', marginTop: 18 }}>
            Paisa + Naukri, ek hi jagah
          </div>
          <div style={{ fontSize: 34, color: '#ffffff', marginTop: 22 }}>
            Calculators | Hindi Khabar | Sarkari Jobs
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
