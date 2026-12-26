import { ImageResponse } from 'next/og';

// Apple touch icon: same MoneyCal logo, rendered to PNG at build time.
export const dynamic = 'force-static';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b2a5b"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs><rect width="512" height="512" fill="url(#b)"/><path d="M116 384 V160 L256 300" fill="none" stroke="#ffffff" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="M256 300 L382 158" fill="none" stroke="#22c55e" stroke-width="58" stroke-linecap="round"/><path d="M318 140 H396 V218" fill="none" stroke="#22c55e" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/><path d="M396 384 V268" fill="none" stroke="#ffffff" stroke-width="58" stroke-linecap="round"/></svg>`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(LOGO_SVG)}`}
        width={180}
        height={180}
        alt=""
      />
    ),
    { ...size },
  );
}
