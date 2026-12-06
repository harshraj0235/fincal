# MoneyCal master ranking plan

_Draft for owner approval, 2026-12-06. Nothing below is built yet except Phase 0, which is in [harshraj0235/fincal#8](https://github.com/harshraj0235/fincal/pull/8)._

## 1. The honest goal

No one can guarantee a first-page position on Google. On money topics ("Your Money or Your Life"), Google ranks the pages it trusts most to be **correct, current and accountable**. The 2026 core updates hit finance sites with unedited AI content hardest. The plan below is about becoming the most correct and most useful Indian money calculator site, because that is what Google ranks over time.

**Target (directional, not promised):** a top-10 position for 50 calculator keywords within 6 months of Phase 0 going live. Organic clicks should grow every month, measured in Search Console.

## 2. Who wins Indian finance search today, and where MoneyCal can beat them

| Who | Size (third-party estimates) | Why they rank | Their weak spot (our opening) |
|---|---|---|---|
| Moneycontrol, Economic Times, Financial Express | Moneycontrol about 154M visits a month (Semrush, Apr 2026); ET about 57M | News authority, freshness, huge link profile | Calculators are an afterthought: thin, slow, ad-heavy |
| Groww, Zerodha, INDmoney, Angel One, ET Money | Zerodha about 23M a month (Semrush, Jul 2025) | Brand searches, fast single-purpose calculators | Little explanation; English only; every tool pushes you to their product |
| ClearTax, Tax2win | (no public figure found) | Always-current tax rules, deep guides | Tax only; pages get very long; lead-gen for filing |
| BankBazaar, Paisabazaar | (no public figure found) | Rate tables, eligibility tools | Commercial bias; comparisons favour partners |
| Bank sites (HDFC, ICICI, SBI) | HDFC about 33M a month | Brand trust | Only their own products |

Search demand is concentrated in calculators. "sip calculator" alone has about 41 lakh non-brand searches a year in India (Techmagnate FY25 report). EMI, income tax, FD, PPF, HRA, gratuity, SWP and salary calculators follow.

**Where MoneyCal can win:**
1. **Neutral:** no product to sell, so we can say what is actually best.
2. **Always-correct rules:** one tested engine per rule set. This is done for income tax; TDS, small-savings rates, EPF and gratuity come next.
3. **Bilingual:** Hindi and Hinglish explanations next to the English tool. No large competitor does this well.
4. **Scenario answers:** "tax on ₹15 lakh salary FY 2026-27" or "EMI on a ₹50 lakh home loan" answered with real computed tables, not just an empty tool.

## 3. Phases

### Phase 0: stop the bleeding (done, awaiting merge)
- Correct FY 2026-27 tax engine across all tax tools; Finance Act 2025 TDS thresholds.
- Canonical, sitemap and 3,893 legacy-URL redirect fixes.
- 211 off-topic and piracy Discover posts removed; fake credentials removed.
- SWP and stock average calculators; CTC calculator computes tax itself.
- **Owner actions:**
  - Merge PR #8.
  - In Search Console, resubmit `sitemap.xml` and request indexing for the top 20 calculators.
  - Disconnect the unused Netlify integration.

### Phase 1 (weeks 1–4): technical foundation
1. **Speed:** measure Core Web Vitals on the 20 biggest calculator pages, then cut client JavaScript. Many pages load framer-motion, chart.js and d3 for a single form. Target: all 20 pass on mobile.
2. **One calculator template:**
   - Page order: direct answer, tool, worked example with a table, formula and source, FAQ, then "Reviewed by", "Last reviewed" and sources.
   - Schema: FAQ, Breadcrumb and WebApplication.
   - Template page: `/tools/income-tax-calculator/`.
3. **Duplicate tools:** several tools exist twice under different hubs (EMI, GST, salary). Pick one URL each, 301 the rest, and merge their best content.
4. **Thin and duplicate content audit:** the blog data files hold thousands of posts. Score each post on words, uniqueness, topic fit and traffic, then:
   - keep and improve,
   - merge and redirect, or
   - noindex.
   No deletion of indexed pages without owner sign-off on the list.
5. **Remaining stale years:** 23 files still say "2024" or "2025" for rules that have changed. Fix them, or put them through the review queue.
6. **Programmatic dispatcher pages** (`/calculators/programmatic-*`): check that each produces unique, useful output. Noindex any that don't.

### Phase 2 (weeks 4–10): topic clusters (the main ranking lever)
Build six hubs. Each has one hub page, every related calculator, 5–10 guides and a scenario table, all linked both ways.

| Cluster | Core keywords | Tools (✓ = exists) | Scenario pages (computed, limited) |
|---|---|---|---|
| Income tax | income tax calculator, new vs old regime, tax on salary | ✓ income tax, regime comparison, HRA, 80C, advance tax, TDS | tax on ₹5L to ₹50L salary, in steps |
| Salary | ctc to in hand, salary calculator, gratuity | ✓ CTC/in-hand, gratuity, 8th pay commission, DA arrears | in-hand for common CTCs (₹6L to ₹50L) |
| Loans | emi calculator, home loan emi, prepayment | ✓ EMI, home, car, personal, prepayment, affordability | EMI tables by amount, rate and tenure |
| Mutual funds | sip calculator, swp, lumpsum, step-up sip | ✓ SIP, SWP, lumpsum, step-up, XIRR, stock average | "₹5,000 SIP for 10/15/20 years" |
| Savings schemes | ppf, sukanya, fd, rd, post office, scss, nsc | ✓ all | rate tracker page |
| Retirement | epf, nps, retirement corpus, pension | ✓ EPF, NPS, retirement, pension, APY | corpus needed by age and expense |

Scenario pages are capped at about 20 per cluster. Each has its own computed table and explanation. Thousands of near-identical city or amount pages would count as doorway spam.

### Phase 3 (weeks 8–16): trust and links
1. **Real reviewers:** one practising CA for tax and one SEBI-registered adviser or CFP for investing, with name, registration number and a profile page. This is the single biggest trust signal for finance pages. It needs owner action: hire or partner.
2. **Original data assets (link magnets):**
   - Small-savings rate tracker, from the quarterly Ministry of Finance notification.
   - FD rate tracker for the top 20 banks, from their own rate pages.
   - EPF interest history.
   - Tax slab history since 2014.
   Journalists and bloggers cite pages like these.
3. **Embeddable calculators:** the `/embed-page` route exists. Offer a free embed with a credit link to finance bloggers and CA firms.
4. **Digital PR:** one data story a month, for example "how much tax a ₹12.75L salary saves under Budget 2025 rules, by state."

### Phase 4 (ongoing): growth engine and freshness
- The two-hourly engine (already built) finds about 10 opportunities per run from RBI, SEBI and PIB feeds and Search Console. It drafts the top two. Every tax, loan and investment draft needs editor approval before it publishes.
- Rule-change drill:
  1. An official notification lands (Budget, RBI rate decision, small-savings rates).
  2. Update the engine and its tests.
  3. Every tool updates on the same day.
  This is a speed advantage over big sites.
- Discover and news: only stories with a direct money angle, each linked to a calculator.
- Hindi: real Hindi pages (`/hi/`) with `hreflang`, starting with the top 10 calculators, written or reviewed by a Hindi editor. No machine-translated copies.

## 4. How progress is measured

| Metric | Source | Check |
|---|---|---|
| Indexed pages; "Not found" count falling | Search Console, Pages report | weekly |
| Impressions, clicks, average position for the 50 target keywords | Search Console, Performance (the growth engine reads it) | weekly |
| Core Web Vitals pass rate | Search Console, CWV report | monthly |
| Calculator correctness | `npm test --prefix growth` in CI | every change |
| Pages with a reviewer and a last-reviewed date | repo audit (`growth/audit.mjs`) | monthly |

## 5. Who does what

| I can do in the repo | Needs the owner |
|---|---|
| Phase 1 code (speed, template, duplicates, stale years); the content audit list | Merge PRs; approve deletion and noindex lists |
| Hub pages, scenario tables, new calculators with tests | A real CA and adviser as named reviewers |
| Rule engines and trackers from official sources | Search Console access for the engine (a credential) |
| Embeds, schema, internal links | Outreach and PR relationships |

## 6. What we will not do
Buy links, publish unreviewed AI articles at volume, use fake reviewer names, keyword-stuff, cloak, or create thousands of city or amount doorway pages. Each of these can bring a manual action that wipes out rankings. Google's spam policies: https://developers.google.com/search/docs/essentials/spam-policies

## Sources
- Semrush, Top finance websites in India: https://www.semrush.com/trending-websites/in/finance
- Semrush, Top investment websites in India: https://www.semrush.com/trending-websites/in/investment
- Ahrefs, India finance websites: https://ahrefs.com/websites/india/finance
- Techmagnate, Mutual Funds Trends India FY25: https://www.techmagnate.com/wp-content/uploads/2025/05/Mutual-Funds-Trends-India-FY_25new.pdf
- Search Engine Land, YMYL guide: https://searchengineland.com/guides/ymyl
