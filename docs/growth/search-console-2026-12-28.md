# MoneyCal Search Console weekly check — 28 Dec 2026

Property: sc-domain:moneycal.in. Performance data to 26 Dec 2026; indexing data to 25 Dec 2026. Read in Search Console 28 Dec 2026; live sitemap verified same day.

## Headline numbers

| Metric | Last 28 days (29 Nov–26 Dec) | Previous 28 days | Change |
|---|---|---|---|
| Clicks | 37 | 21 | +76% |
| Impressions | 562 | 515 | +9% |
| CTR | 6.6% | 4.1% | +2.5 pts |
| Avg position | 40.6 | 34.3 | worse (more deep pages now getting impressions) |

3 months: 86 clicks, 2,283 impressions, CTR 3.8%, avg position 47.7.
Discover: 0 clicks, 0 impressions (3 months) — still not selected; eligibility work done 27 Dec has not converted yet.
Indexed: 1,179. Not indexed: 5,892. No manual actions, no security issues. Core Web Vitals: not enough usage data.
Live sitemap index: 7 sections, 1,195 unique URLs (pages 10, calculators 476, guides 102, jobs 91, schemes 146, rates 134, learn 236), sample all HTTP 200; news-sitemap 70 URLs live (80 discovered in Console, read 27 Dec). www → apex redirect verified.
Sitemaps in Console: moneycal.in/sitemap.xml Success (1,152 discovered, read 27 Dec), news-sitemap.xml Success (80). movie.moneycal.in/sitemap.xml still "Couldn't fetch" after a 28 Dec resubmit (URL loads live with 6 URLs) — subdomain issue, not the main site; consider removing that sitemap / subdomain from the property if it is not a real MoneyCal section. Other subdomains in property: maxsalon (5), photoeditor (119), gkhindi (101) — off-topic subdomains dilute the domain property; owner decision to keep or remove.

## Indexing breakdown (not indexed, 5,892)

- Crawled – currently not indexed: 2,654 (biggest bucket — legacy/thin/duplicate quality signal)
- Discovered – currently not indexed: 1,384
- Alternate page with proper canonical: 1,376
- Duplicate without user-selected canonical: 449
- Page with redirect 16, noindex 5, 404 4, robots-blocked 2, soft 404 1, 403 1. No 5xx.

Read: the live sitemap (1,195) is close to indexed (1,179); the ~5,892 not-indexed are mostly legacy URLs Google already knows, not current sitemap pages. Do not chase indexing them; keep sitemap clean, keep pruning/redirecting, and let the bucket shrink. Next lever is impressions per indexed page, not more URLs.

## What is actually winning (double these)

Brand queries are ~17 of 37 clicks (moneycal 11 clicks, pos 1.2). Non-brand winners:
1. `/guides/gold-etf-vs-physical-gold/` — 5 clicks / 15 imp / CTR 33% / pos 3.1, plus the no-trailing-slash twin 3 clicks / 18 imp / pos 8.6. Total 8 clicks = best non-brand page. FIX: signals split across slash/no-slash variants — enforce one canonical URL everywhere (internal links, sitemap, canonical tag) so it consolidates. DOUBLE: gold cluster — gold ETF vs SGB vs physical, gold loan, gold rate today Hindi, silver ETF; refresh this guide weekly while gold is hot.
2. `/calculators/car-loan-emi-calculator/` — 4 clicks / 46 imp / pos 15. DOUBLE: car-loan EMI scenario pages (₹5/8/10 lakh), link from guides; push pos 15 → page 1.
3. Homepage — 23 clicks / 75 imp (mostly brand). Calculators hub pos 5.7.

## Wasted impressions (fix before writing new volume)

1. `/guides/emi-on-credit-card/` + no-slash twin: 112 impressions, 0 clicks, pos ~83–89. Queries "can we pay emi through credit card" (pos 88), "can we take 2 emi loan" (pos 89). Page exists but ranks nowhere — rewrite to exact intent (can you / how / charges / which banks), Hindi + English mix, worked example, internal links from credit-card calculator; consolidate slash variant.
2. Near-page-1 calculators with 0 clicks — CTR/title problem, cheapest wins: loan-calculator (43 imp, pos 7.7), credit-card-calculator (28, pos 11.1), gst-calculator (22, pos 9.4), loan-emi-calculator (18, pos 8.1), credit-score (14, pos 5.4). Rewrite titles/meta with year + Hindi hook + direct-answer snippet; check duplicate loan/EMI calculator URLs competing with each other.
3. `/sitemap` page itself: 34 imp, pos 5.5, 0 clicks — harmless, ignore.
4. Off-topic legacy queries (up board result 2026 pos 2.5, scholarship pos 4.4): do NOT chase — dilutes finance trust/E-E-A-T.

## Competitor comparison (28 Dec)

- DA hike Jan 2027: Hindi sites (nayahind, trademitra, salamhindustan) rank with dated estimate articles (63% → 68% expected, AICPI-IW Oct 156.7, level-wise salary tables). MoneyCal must match format: level 1–10 salary-increase table, arrears calc, "official announcement expected Mar–Apr" honesty line, update on 31 Dec when Nov CPI-IW lands.
- Small-savings Jan–Mar 2027: tracker pages (paisatools, wealthfeedz, bharatsamachar) already pre-positioned, all saying "not announced yet, expected ~31 Dec", PPF formula pointing ~7.5% vs current 7.1%. MoneyCal rates section must publish/update within hours of the Finance Ministry notification (~31 Dec) — pre-draft the table now, fill rates on announcement. Do not publish expected rates as final.
- Salary/CTC scenario pages are already surfacing in search (₹10/20/30/50 lakh CTC in-hand) — extend the ladder (₹6/8/12/15/25 lakh) and interlink; this format beats generic calculators.
- Big players (Moneycontrol/ET/Groww) still win head terms; MoneyCal's opening remains Hindi long-tail + scenario answers + neutral calculators (see master-ranking-plan.md).

## Content plan changes for this week (28 Dec–4 Jan)

1. P0 fixes first (one batch): slash-canonical consolidation for gold-etf + emi-on-credit-card guides; title/meta rewrite for the 5 zero-click calculators above; emi-on-credit-card guide rewrite.
2. Double winners: 30% of guide slots to gold/silver cluster + car-loan/EMI scenarios + CTC in-hand ladder.
3. Pre-draft and hold: small-savings Jan–Mar 2027 rates post + PPF/SSY/SCSS calculator default update, publish on notification (~31 Dec); DA-hike level-wise table update on Nov CPI-IW (31 Dec).
4. Keep daily volumes, but every guide links to one winning calculator/guide above (internal-link equity to pos 5–15 pages).
5. Discover: no selection yet — keep PNG ≥1200px thumbnails, honest hooks, author/date/schema; do not promise Discover entry. Re-check next Monday; if still 0 after 2 more weeks, audit feed/news-sitemap eligibility and page speed on guide template.
6. Owner decisions: movie/maxsalon/photoeditor/gkhindi subdomains in property; homepage UI pick A/B/C still pending.

Next check: Monday 4 Jan 2027, compare against 37 clicks / 562 imp / 1,179 indexed baseline above.
