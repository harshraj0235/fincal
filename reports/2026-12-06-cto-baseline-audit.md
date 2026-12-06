# MoneyCal.in CTO baseline audit: 6 December 2026

Prepared under `.claude/skills/moneycal-cto/SKILL.md`. Scope: read-only audit of the repository at commit `cbc11ea` plus the existing `live-urls.json` / `seo-audit.json` snapshots. **No production change was made.** The only site-code changes in this branch are a new, empty `/guides/` section and its sitemap entries, which hold approved growth-engine content and stay empty until an editor approves something.

> **Limitation:** the audit sandbox could not reach moneycal.in (network policy), so live status codes, rendered HTML, Core Web Vitals and Search Console data were **not** observed. Every live-site claim below is an inference from the code and from `live-urls.json`, and is marked as needing verification. The first scheduled cycle on GitHub Actions has network access and will re-check the RSS feeds. GSC data arrives once OAuth is connected (see `docs/growth/automation-runbook.md`).

## 1. Stack and architecture (detected)

| Area | Finding |
|---|---|
| Framework | Next.js **16.3.1** App Router, React 19.2, TypeScript, Tailwind 3 |
| Hosting | Cloudflare (Pages/Workers via `@opennextjs/cloudflare`; `wrangler.toml` → `.vercel/output/static`, `nodejs_compat`) |
| Build config | `trailingSlash: true`, `images.unoptimized`, `typescript.ignoreBuildErrors: true` (type errors never fail a build) |
| Routes | 800 `page.tsx` files, 19 dynamic segments (`/discover/[slug]`, `/news/[slug]`, `/calculators/[id]`, `/tax-tools/[...slug]`…) |
| Content storage | Hard-coded TypeScript modules: 667 Discover articles (`src/data/discover/*.ts`), news registry (`src/cms-content`), blog, schemes, masterclass, GK, astro, crypto data files. No CMS, no database. |
| Calculators | 137 components in `src/calculators/` + many route-local clients; 112 tools listed in `src/data/calculatorData.ts` |
| SEO plumbing | `src/app/sitemap.ts` (static + calculators + discover only), `src/app/robots.ts`, per-page `generateMetadata` |
| Automation before this branch | None (no `.github/`, no tests). About 60 one-off `scripts/fix-*.js` migration scripts in the repo root and `scripts/`. |
| Tests | **None** for formulas, metadata or sitemap |

The commit history ("Next.js Production Ready Codebase", then Cloudflare build fixes) shows a **recent migration from a Vite SPA to Next.js**. Most of the risk below comes from that migration.

## 2. Top technical SEO risks (ranked by likely traffic impact)

### P0-1. About 54% of previously live URLs have no route in the new codebase
`live-urls.json` (6,741 URLs from the pre-migration site) vs the 800 App Router routes: **3,653 URLs match no route** and would return 404 unless something outside this repo redirects them.

| Prefix | Unmatched | Likely cause |
|---|---|---|
| `/hi/…` | 3,039 | The Hindi locale tree was not ported (there is no `/hi` route or i18n routing). |
| `/news/<category>/<slug>/` | 366 | The old URLs were nested; the new route is flat `/news/[slug]/`. |
| `/learn/…` | 100 | Some learn sub-pages were not ported. |
| `/tools/…` | 39 | Tools that were not ported. |
| `/web-stories/…` | 32 | No web-stories route. |
| `/exceltool/`, `/category/`, `/taxation-2026/`, `/msme-subsidies/`… | ~77 | Old sections. |

**Verify first:** crawl a sample, or check GSC → Pages → "Not found (404)". If confirmed, this is the single biggest organic-traffic leak. Proposed fix (needs approval): 301 map for nested news → flat news; redirect or rebuild `/hi/` (decide whether Hindi is strategic; 3,039 URLs is a lot of thin, translated inventory); 301 the rest to their closest equivalents. Do **not** mass-redirect to the homepage.

### P0-2. Canonicals and sitemap point at redirecting URLs
`next.config.ts` sets `trailingSlash: true`, but **796 `canonical` values in 794 files** and **every URL in `sitemap.ts`** omit the trailing slash. Each canonical and sitemap URL therefore 308-redirects to the `/…/` version. Google tolerates this, but it wastes crawl budget and weakens canonical signals across the whole site. The fix is mechanical (append `/`), but it changes canonical and sitemap rules, so it needs your approval.

### P1-3. Sitemap is incomplete and its `lastmod` is unreliable
- It contains only static pages, calculators and Discover. It is missing blog, news, government-scheme, IPO, learn and GST detail URLs.
- `lastModified: new Date()` stamps every static and calculator URL with the build time. Google ignores lastmod that is not consistently accurate.
- With roughly 1,000+ intended URLs, split it into a sitemap index (tools / guides / news / discover).

### P1-4. Site-wide metadata issues
- The root layout sets `alternates.canonical: 'https://moneycal.in'`, which every page that does not override it inherits. Any page without its own canonical declares the **homepage** as its canonical.
- `keywords` meta is site-wide and ignored by Google (harmless noise).
- The homepage description claims "India's #1 free financial platform". Unsubstantiated superlatives hurt trust signals.

### P1-5. Build safety
`ignoreBuildErrors: true` together with no tests means broken pages can ship silently. Recommendation: a CI job that runs `next build` and a route smoke test before deploy.

## 3. Content-quality risks (site-wide helpful-content exposure)

| Signal | Count | Example |
|---|---|---|
| Discover articles off-topic for a finance site (movies, cricket, football, celebrity, astrology) | **91 of 646** | `aamir-khan-3rd-marriage-fake-news-busted`, `dhamaal-4-movie`, `fifa-world-cup-2026-bracket` |
| Clickbait titles ("Shocking", "Insane", "Secret", "Destroy the competition") | 13 | "Bajaj Auto vs Suzuki: The Shocking New EV Launch That Will Destroy The Competition!" |
| Article referencing a piracy site | 1 | `odyssey-movie-2026-hindi-dubbed-vegamovies`: **remove first**; legal and quality risk |
| "100% approval" style promises in news titles | several | "PMEGP Loan Subsidy 2026: The Ultimate 100% Approval Guide" |
| Unverifiable first-person credential claim | 1 | `src/calculators/SipCalculator.tsx`: "As a Certified Financial Planner…" (no named, verifiable CFP on the site) |
| Generic bylines ("MoneyCal Team", "Financial Desk") on YMYL news | most Discover items | Google's guidance favours clear, real authorship for finance content |

The full list is in `docs/growth/content-review-queue.csv`, with each item marked *review* and no automatic action. Google's site-wide quality systems judge the whole domain, so 90+ entertainment posts on a finance domain can drag down the calculators. Recommendation: for each item, decide keep, improve, consolidate, noindex or remove.

## 4. Calculator correctness and freshness risks

The current financial year is **FY 2026-27**. 23 calculator/tax files reference tax years older than FY 2025-26 (`docs/growth/tool-inventory.csv`, `growth/data/audit-latest.json`).

### Critical: the Income Tax Calculator uses FY 2024-25 new-regime slabs
`src/app/tools/income-tax-calculator/IncomeTaxCalculatorClient.tsx:82-104` applies 0–3L / 3–7L 5% / 7–10L 10% / 10–12L 15% / 12–15L 20% / >15L 30%, with the 87A rebate at ₹7L. Finance Act 2025 replaced these from FY 2025-26: 0–4L / 4–8L 5% / 8–12L 10% / 12–16L 15% / 16–20L 20% / 20–24L 25% / >24L 30%, with the rebate up to ₹12L taxable income.

| Gross salary | Site today (new regime, incl. cess) | Finance Act 2025 rules | Overstatement |
|---|---|---|---|
| ₹10,00,000 | ₹44,200 | **₹0** | ₹44,200 |
| ₹12,75,000 | ₹83,200 | **₹0** | ₹83,200 |
| ₹16,00,000 | ₹1,53,400 | **₹1,13,100** | ₹40,300 |
| ₹25,00,000 | ₹4,34,200 | **₹3,19,800** | ₹1,14,400 |

(Site figures come from running the new-regime logic in lines 82-104 verbatim. Reference figures come from `growth/reference/incomeTaxNewRegime.mjs`, which has golden tests.) The Income Tax Calculator is probably MoneyCal's highest-value search page, and today it overstates tax for most salaried users. **The formula has not been changed**, per your rule. A ready-to-review fix plan is in `docs/growth/formula-review-queue.md`. FY 2026-27 rates must be confirmed against the Finance Act 2026 / Income-tax Act 2025 before shipping.

### Other formula and content issues (also unchanged; queued for review)
- **Gratuity Calculator content** has several errors. It says government gratuity is "salary × years × 1/4" (the real rule is ¼ of emoluments for each completed six-monthly period, capped at 16.5× emoluments). It says the ₹20L cap applies to government employees (the central-government ceiling was raised to ₹25L in 2024). It says "employer cannot pay beyond ₹20L even voluntarily" (incorrect). It says non-covered employees get a ₹10L exemption (the limit has been ₹20L since 2019).
- **EPF rate 8.25% "FY 2025-26"**: confirm that EPFO has notified the FY 2025-26 rate before it is presented as final.
- **SIP page** shows return-expectation tables ("Small-cap 14-18% CAGR") without sources or as-of dates. Label them as historical ranges with a source, or remove them.
- Tool names carrying stale years: "Advanced Loan Calculator 2024".
- No calculator has automated test vectors. The engine adds the first ones (income tax reference).

## 5. GSC / GA4 integration status

| Integration | Status |
|---|---|
| Google Search Console | **Not connected.** The engine has a read-only OAuth client (`growth/lib/gsc.mjs`, `growth/gsc-check.mjs`). Setup steps are in `docs/growth/automation-runbook.md` §3. Nothing is claimed until `gsc-check` succeeds. |
| GA4 | Not detected in the codebase (no gtag / GA component found). Recommend adding it with consent handling before measuring conversions. |
| Google Trends | Not used. Its API is limited-access alpha, so the engine does not depend on it. |
| PageSpeed Insights | Not connected (planned for the 60-day phase). |
| Claude API | The engine is ready. It needs the `ANTHROPIC_API_KEY` repository secret. |

## 6. Top 10 opportunities (evidence-backed, no invented volumes)

No GSC or keyword provider is connected yet, so **search volume and difficulty are unknown**. The ranking is by user need, evidence and product fit.

| # | Opportunity | Evidence | Type |
|---|---|---|---|
| 1 | Recover the about 3,650 orphaned legacy URLs (redirect map) | `live-urls.json` vs routes | Technical |
| 2 | Correct the Income Tax Calculator to current law, with a visible as-of date and method | Code lines 82-104 vs Finance Act 2025 | Tool (approval) |
| 3 | Trailing-slash canonicals and sitemap (796 files) | `next.config.ts` vs canonicals | Technical |
| 4 | Complete the sitemap (blog/news/schemes/IPO/learn), real lastmod, sitemap index | `sitemap.ts` | Technical |
| 5 | Quality cleanup of 91 off-topic and 13 clickbait Discover items, plus the piracy-referencing article | `content-review-queue.csv` | Content |
| 6 | Old vs new regime comparison and salary in-hand (CTC to take-home) for FY 2026-27 | Stale year refs in 6 tax tools | Tool (approval) |
| 7 | Gratuity calculator and guide corrected to current central-government and Payment of Gratuity Act rules | Content errors above | Tool + guide |
| 8 | Real author and reviewer pages, a corrections policy, and replacing "MoneyCal Team" bylines on YMYL content | Generic bylines, credential claim | E-E-A-T |
| 9 | Monthly-return utilities (EMI/rate-change tracker, SIP goal tracker with saved inputs kept locally) | Product-fit, retention goal | Product |
| 10 | Source-checked explainers when RBI/SEBI/CBDT/EPFO actually change a rule (from the engine's official feeds) | Engine discovery | Content |

## 7. 30 / 60 / 90-day roadmap

**Days 0–30: stop the leaks, fix the money math**
- Verify 404s for legacy URLs in GSC; ship an approved 301 map (nested news, learn, tools); decide the Hindi strategy.
- Fix trailing-slash canonicals and sitemap URLs; split the sitemap into an index with accurate lastmod; add the missing sections.
- Ship the approved Income Tax Calculator fix with golden tests, and a visible "rules as of" line with links to the Finance Act and the CBDT pages.
- Remove the piracy-referencing article; work through the off-topic/clickbait review queue.
- Connect GSC (read-only) and add the secrets; turn the growth cycle on in draft/approval mode.
- Add CI: `next build` plus route smoke tests plus growth tests on every PR.

**Days 31–60: make the core tools best-in-class**
- Tool by tool (EMI, SIP, PPF, FD/RD, EPF, NPS, HRA, gratuity, capital gains, GST): document the method, add test vectors, show assumptions and a breakdown, keyboard and mobile QA.
- Real author, reviewer and editorial-policy pages; bylines on all YMYL content.
- Use GSC striking-distance and low-CTR queries (from the engine) to improve existing calculator pages before creating new ones.
- PageSpeed / CrUX baseline and fixes for the heaviest routes (Discover and data-heavy pages bundle large TS data modules).

**Days 61–90: authority and retention**
- Topic hubs (income tax, home loans, retirement, small savings) linking tools, guides and official sources.
- Monthly-return utilities: rate-change alerts for EMI and FD, and an FY tax planner, with privacy-safe local storage.
- Monthly growth review from GSC: double down on page types that earn clicks; stop patterns that don't.
- Consider moving content from TS modules to MDX/JSON or a headless CMS (smaller bundles, simpler editing).

## 8. Two-hour automation: what was implemented (and what was deliberately not)

Implemented on this branch (details in `docs/growth/automation-runbook.md`):
- `growth/` engine (Node 22, only dependency `@anthropic-ai/sdk`). It discovers up to 10 opportunities per run from official RSS feeds, GSC and repository audits; scores them transparently; researches at most 3 with Claude and web search; drafts at most 2; runs an independent AI fact-check plus an 18-check deterministic quality gate.
- `.github/workflows/growth-cycle.yml`, every 2 hours with a kill switch. It **auto-commits and pushes** the queue, drafts and reports to the `growth-engine/queue` branch and keeps one review PR open.
- `.github/workflows/growth-publish.yml` **auto-publishes on approval**. Once an editor marks a draft approved (in the PR, or via a manual workflow run), the gate is re-checked, the guide is written to `src/data/guides/published.json`, and the change is pushed to `main`, which Cloudflare deploys.
- The `/guides/[slug]/` route (statically generated, trailing-slash canonical, Article and Breadcrumb JSON-LD, sources and as-of date shown). Unknown slugs return 404; the hub is `noindex` while empty.

Deliberately **not** automated, per your final rule: publishing without editor approval, any change to formulas or rates, deletions, redirects, noindex, and canonical or robots rule changes. The engine *proposes* these in each run report.
