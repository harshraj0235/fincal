# Page speed: Phase 1, step 1 (2026-12-06)

## How this was measured
- Production build (`next build` + `next start`) on a local machine; not the live site.
- Playwright, Pixel 7 profile, 4× CPU slowdown.
- **JS** is all JavaScript downloaded until the network is idle. It includes link prefetches, so it is higher than what blocks first render.
- **TBT** is total blocking time. It comes from one run and varies by about ±80 ms between runs on the same build, so treat small differences as noise.
- Lab numbers only. Check the real-user Core Web Vitals report in Search Console about 28 days after deploy.

## What changed
| Change | Pages affected | Why it was slow |
|---|---|---|
| Header menus: framer-motion replaced with CSS animations | every page | 116 KB animation library loaded just for menu open/close |
| Search box: loads the calculator list when someone starts typing | every page | 105 KB list loaded before anyone searched |
| PDF and Excel export: `jspdf`, `html2canvas`, `xlsx` load on click | 84 tools (GST, corporate finance, festival, loan tools…) | about 600 KB loaded on every visit for a button few people press |
| Related news on calculator pages: loads after the tool is interactive | tools using `CalculatorContentWrapper` | 148 KB news registry in the first load |
| Income tax charts: loaded after the form | `/tools/income-tax-calculator/` | 306 KB chart library ahead of the calculator |
| IPO dashboard gets only the 11 fields its list shows, from the server | `/ipo/` | the full IPO dataset (1.3 MB) was sent to the browser |
| IPO reviews rendered on the server, no client component | `/ipo/<slug>/` | page HTML was a loading spinner; the review appeared after a fake 200 ms delay. Google now gets the full review in the HTML. |

Fixes found along the way:
- **IPO reviews:** each said "Updated: <today's date>" on every visit, which was not true. It now shows the IPO's listing date.
- **News links:** news links on calculator, news and author pages pointed at `/news/<category>/<slug>`, which redirects. They now link to the live URL.
- **Empty IPO pages:** `/ipo/ipo-hub/`, `/ipo/ipo-detail/` and `/ipo/ipo-target-page/` were component folders served as empty pages ("Ipo Detail | MoneyCal"). They now 301 to `/ipo/`.

Financial formulas were not changed.

## Render-blocking JavaScript (scripts in the page HTML)
| Page | Before | After |
|---|---|---|
| `/` | 903 KB | 674 KB |
| `/calculators/emi-calculator/` | 947 KB | 823 KB |
| `/tools/income-tax-calculator/` | 1,492 KB | 711 KB |
| `/gst-tools/gst-calculator/` | 1,682 KB | 703 KB |
| `/ipo/` | 2,234 KB | 808 KB |

## All JavaScript downloaded, and TBT (20 pages)
| Page | JS before (KB) | JS after (KB) | TBT before (ms) | TBT after (ms) |
|---|---|---|---|---|
| `/` | 1,201 | 1,077 | 491 | 468 |
| `/tools/income-tax-calculator/` | 1,382 | 1,159 | 629 | 453 |
| `/calculators/emi-calculator/` | 2,312 | 1,328 | 383 | 231 |
| `/calculators/home-loan-calculator/` | 2,292 | 1,309 | 389 | 176 |
| `/calculators/sip-calculator/` | 1,421 | 1,296 | 191 | 171 |
| `/calculators/fd-calculator/` | 1,412 | 1,287 | 168 | 254 |
| `/calculators/ppf-calculator/` | 1,411 | 1,287 | 133 | 157 |
| `/calculators/nps-calculator/` | 1,413 | 1,289 | 144 | 191 |
| `/calculators/compound-interest-calculator/` | 1,407 | 1,282 | 188 | 148 |
| `/gst-tools/gst-calculator/` | 1,621 | 907 | 288 | 165 |
| `/calculators/swp-calculator/` | 1,014 | 889 | 85 | 107 |
| `/calculators/ctc-calculator/` | 1,025 | 900 | 95 | 142 |
| `/calculators/gratuity-calculator/` | 1,192 | 920 | 115 | 106 |
| `/calculators/hra-calculator/` | 1,031 | 906 | 123 | 178 |
| `/calculators/tds-calculator/` | 1,036 | 912 | 98 | 167 |
| `/tools/lumpsum-calculator/` | 977 | 749 | 269 | 218 |
| `/calculators/rd-calculator/` | 1,036 | 912 | 189 | 146 |
| `/calculators/epf-calculator/` | 1,032 | 908 | 191 | 157 |
| `/ipo/` | 2,124 | 577 | 536 | 600–1,050 |
| `/ipo/<slug>/` | 2,173 | 577 | 135 | 490–520 |

**What did not improve:**
- **TBT on the IPO pages went up.** Before, the server sent a spinner and the content arrived later. Now the full list or review is in the HTML, and the browser does more work to attach it. That trade is right for search, because Google now sees the content. Their TBT is the next thing to fix: shorten the 110-card list (paginate or show the first 20) and trim the shared header.
- **The homepage and income tax page are still near 450 ms TBT.** Google's "good" threshold is 200 ms. Most of it is the shared header and its mega menu, the i18n set-up and the homepage widgets.

## Next steps
1. Header: render the menu link lists on the server, and keep only the open/close buttons as client code.
2. i18n: load the Hindi strings only on Hindi pages.
3. IPO dashboard: show 20 IPOs at first, with a "show more" button.
4. After deploy, check PageSpeed Insights on the five busiest calculators, and the Search Console Core Web Vitals report a month later.
