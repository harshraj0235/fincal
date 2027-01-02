# Editorial policy for automated drafts (internal)

This is the policy the growth engine enforces. The public editorial policy page is `src/app/editorial-policy/`.

1. **Primary sources first.** Every draft needs ≥2 sources, at least one from `growth/config.json → official_domains` (RBI, SEBI, CBDT/Income Tax Dept, CBIC/GST Council, Finance Ministry/PIB, EPFO, PFRDA, IRDAI, NPCI, India Post, NSE/BSE/AMFI, gazette).
2. **Fact ledger.** Every ₹ amount and percentage in the body must appear in the draft's `fact_ledger`, either with the source URL it came from or with an explicit derivation (for worked examples). The gate fails below 90% coverage.
3. **As-of date** on every draft. Distinguish current, proposed and old rules.
4. **No advice, predictions, hype or guarantees** (banned-phrase list in `growth/lib/quality.mjs`).
5. **No fabricated people.** Drafts carry no author. A guide shows "Reviewed by <name>" only if that editor approved it. Editors are real people listed in `growth/config.json`.
6. **No duplicates.** If an existing page covers the intent, the engine proposes an *update* instead of a new page.
7. **Independent fact-check.** A second Claude pass with web search re-verifies facts and recomputes examples; any critical or major issue fails the gate.
8. **Corrections.** Fix errors in the draft or guide and re-publish; `updated_at` changes only on substantive review.
9. **Volume.** At most 2 drafts per 2-hour cycle. Quality gates decide what is publishable, not the schedule.

Checklist used at review: `.claude/skills/moneycal-cto/references/editorial-checklist.md`.

## Primary-source checklist by topic (Patch 05, 2 Jan 2027)
At least one primary source per guide, retrieval date shown; news only as corroboration.
- Gold/silver: IBJA (ibja.co) first; city jeweller rates labelled as local indication.
- DA / 8th Pay: Labour Bureau AICPI release, DoPT/Finance Ministry orders, PIB.
- RBI/banking/UPI: RBI press release/notification, NPCI for UPI rules.
- Mudra/MSME: MUDRA, JanSamarth, MSME Ministry, SIDBI.
- Schemes/PM Kisan: PIB, ministry portal (pmkisan.gov.in), state government order.
- Tax/GST: CBDT, CBIC/GST Council notification.
- IPO/markets: SEBI, NSE, BSE filings; GMP always labelled unofficial, no buy/sell advice.
- Jobs/results: official recruiting body notification only for dates/vacancies.
Cannibalisation rule: one topic = one canonical hub (gold rate, silver rate, DA tracker,
PM Kisan status); dated news guides link up to the hub; no bulk redirects without
Search Console impression data (28 days) and editor approval.
