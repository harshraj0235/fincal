# Source registry

Primary sources the engine monitors or prefers. Feed URLs are verified on the first GitHub Actions run; failures appear in `reports/runs/<date>.md` and never stop a run.

| Publisher | Use | Discovery feed (config.json) | Notes |
|---|---|---|---|
| Reserve Bank of India | Repo rate, banking/NBFC/payment rules, KYC | `rbi.org.in/pressreleases_rss.xml`, `notifications_rss.xml` | Verify the feed URLs on the first run |
| SEBI | MF, IPO, broker and investor rules | `sebi.gov.in/sebirss.xml` | |
| PIB (Ministry of Finance) | Budget, small savings rates, tax announcements | `pib.gov.in/RssMain.aspx?ModId=6…` | Region/language parameters may need adjusting |
| Income Tax Department / CBDT | Slabs, ITR dates, TDS, circulars | none (no stable RSS) | Cite incometaxindia.gov.in / incometax.gov.in pages directly |
| CBIC / GST Council | GST rates, notifications | none | |
| EPFO | EPF interest, rules | none | |
| PFRDA | NPS / APY | none | |
| IRDAI | Insurance rules | none | |
| NPCI | UPI limits and rules | none | |
| India Post / NSI | Small savings rates | none | Quarterly; confirm via the Finance Ministry notification |
| e-Gazette | Final notified law | none | |

Add a row when a new official source is used. For tax-year logic, record the Finance Act section and the URL used.
