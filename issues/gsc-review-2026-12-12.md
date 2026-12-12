# CredSettle Search Console review and new-page opportunities, 12 Dec 2026

Source: Search Console API, read-only. Properties: `sc-domain:credsettle.com` and, for lane overlap, `sc-domain:amalegalsolutions.com`. Data runs to 10 Dec 2026, because Search Console lags about 2 days.

Comparison windows (deploy day 26 Nov excluded):
- **Before:** 12–25 Nov
- **After:** 27 Nov – 10 Dec
- **Keyword analysis:** 90 days, 12 Sep – 10 Dec

Read every rule in `issues/LEAD_DIFFERENTIATION_PLAN_2026-11.md` before building any page proposed here.

**Limits of the data:**
- Search Console only shows queries that pass its privacy threshold. Over 90 days, queries cover **1,056 of 6,996 clicks (15%)**, so the keyword numbers are directional.
- Search Console does not separate AI Overviews or AI Mode traffic; it is folded into web search. "AI-style" below is inferred from the shape of the query.
- The "after" window falls in December, the start of settlement season, so not all of the uplift is down to the fixes.

## 1. Since the SEO fixes

| 14 days | Clicks | Impressions | CTR | Avg position |
|---|---|---|---|---|
| Before (12–25 Nov) | 1,037 | 72,657 | 1.43% | 11.3 |
| After (27 Nov – 10 Dec) | 1,372 | 111,520 | 1.23% | 12.3 |
| Change | **+32%** | **+53%** | −0.20 pt | +1.0 |

The latest week (7–10 Dec) averages about 134 clicks a day, against 74 a day before the fixes. Position slipped because many more pages now get impressions for long-tail queries; that's expected.

| Section | Clicks before → after | Impressions before → after | Pages with impressions |
|---|---|---|---|
| Lenders (`/loan-settlement-by-bank`, `/loan-settlement`) | 534 → 615 | 43.2k → 56.0k | 391 → 421 |
| Other root pages | 282 → 433 | 30.3k → 46.2k | 661 → 630 |
| Resources (articles, wording restored) | 78 → **136** | 6.9k → 12.8k | 116 → 133 |
| Services | 115 → 123 | 6.4k → 8.7k | 337 → 367 |
| New lane pages (Nov 2026) | 16 → **53** | 1.2k → 4.7k | 8 → 36 |
| Credit card issuer × state | 4 → 8 | 1.1k → 1.1k | 297 → 323 |
| Credit card issuers + hub | 7 → 7 | 0.5k → 0.7k | 27 → 30 |
| City pages | 11 → 11 | 0.2k → 0.3k | 62 → 93 |

**Other checks:**
- **Sitemap index:** submitted, 0 errors, 3,602 URLs, last downloaded 12 Dec.
- **`/credit-card-settlement-by-bank`:** indexed, crawled on 26 Nov. In its first 2 weeks it had 304 impressions at position 16.8 and 3 clicks.
- **Made-up URLs:** `/credit-card-settlement/zzfakebank` is "unknown to Google", so no junk URLs were indexed.
- **Issuer pages:** still barely visible. `/credit-card-settlement/hdfc` was last crawled on 21 Oct, before the fixes. Their new crawl path (the HTML sitemap and the directory page) needs more time.
- **Live checks on 12 Dec:** all sitemap sections serve, and made-up URLs still return 404.
- **Still open:** the apex domain `credsettle.com` still redirects with a **307**. Change it to 308 in Vercel → Domains.

**Repo since 7 Dec:**
- One commit, which added an optional ₹11 priority-call link to PayU on `/check-eligibility`. Our Permissions-Policy header doesn't affect the external PayU page.
- 13 new CMS articles, which appear in the sitemap automatically.
- No regressions.

## 2. Keyword-style vs AI-style queries (90 days, non-brand)

"AI-style" means conversational queries: question-led with 5+ words, 8+ words, or containing "?". These are typical of AI Overviews, AI Mode and assistant-driven search.

| Style | Queries | Impressions | Clicks | CTR | Avg position |
|---|---|---|---|---|---|
| Keyword-style | 11,016 | 74,072 | 781 | 1.05% | 28.1 |
| AI-style | 2,060 | 13,269 | 66 | 0.50% | 26.9 |
| AI-style, commercial intent | 700 | 4,625 | 21 | 0.45% | 34.2 |

**Before vs after the fixes:** AI-style impressions rose from 2,366 to 3,625 (+53%) and keyword-style from 12,879 to 18,587 (+44%). AI-style's share holds at about 16% of impressions.

**Top AI-style queries:**

| Query | Impressions | Position |
|---|---|---|
| does mpokket agent visit home | 305 | 3.8 |
| does mpokket send recovery agents to home | 201 | 4.1 |
| does kreditbee send recovery agents | 145 | 9.3 |
| how to calculate loan settlement amount | 114 | 38 |
| will kreditbee people come to home | 93 | 7.8 |
| how to settle credit card debt | 84 | 53 |

**Takeaway:** AI-style queries click through at half the rate of keyword queries, and the commercial ones rank poorly (position 34). Every new page should:
- open with a 40–60-word direct answer
- use question-form H2s that mirror these phrasings
- carry dated, sourced facts

These are the AI-citation rules already in the action plan.

**Keyword-style strengths (90 days):**

| Topic | Position | Clicks |
|---|---|---|
| SBI OTS scheme 2026 | 3.3 | 79 |
| Union Bank OTS | 4.1 | 15 |
| mPokket settlement | 6.4 | 42 |
| Rinn Samadhan | ~7 | — |
| RBL card settlement % | 3.2 | — |
| Kotak card settlement % | 6.4 | — |
| ICICI card settlement % | 7.6 | — |

**Keyword-style weaknesses:**
- generic "credit card settlement / process / debt settlement": 2,451 impressions at position 58
- the HDFC credit card cluster: positions 36–39
- "credit card settlement letter": position 35
- "credit card settlement agency": position 31

## 3. New pages for commercial and transactional traffic

**Method:**
1. Took commercial and transactional queries only (settlement %, letters and NOC, contacts, process, apply/OTS, offers, calculators).
2. Kept those in CredSettle's lanes:
   - A: credit card issuer × problem
   - B: PSU OTS trackers
   - C: small app lenders
3. Dropped AMA and SettleLoans lane topics.
4. Checked `src/app` for an existing page on the same intent.
5. Compared AMA's position on the same queries.

"Demand" is the larger of CredSettle's and AMA's 90-day impressions for the query cluster.

### Tier 1: build first (lane A, little or no AMA overlap)

| # | Proposed slug | Target cluster (examples) | Demand (90d) | CredSettle now | AMA now | Why |
|---|---|---|---|---|---|---|
| 1 | `/credit-card-settlement-letter-format` | "credit card settlement letter", "…letter from bank", "…request letter sample", "axis bank credit card settlement letter format" | **765** | 534 impr, pos 31 | pos 18.6 | Neither site ranks well. No card-specific letter page exists (only `/rbl-credit-card-settlement-letter-format` and generic loan-letter pages). Link the RBL page and `/verify-loan-settlement-letter`. |
| 2 | `/hdfc-credit-card-settlement-percentage` | "hdfc credit card settlement percentage", "hdfc bank credit card settlement percentage" | **403** | 289 impr, pos 36 | pos 14.5 | Biggest issuer, no % page. Same template as the Kotak/PNB/HSBC % pages, which rank 3–7. Give ranges with caveats, sourced and dated. |
| 3 | `/hdfc-credit-card-settlement-email-id-and-number` | "hdfc credit card settlement department contact number", "…settlement number / email id", "…settlement letter / noc" | **465 + 254** | 73 impr, pos 48 | pos 12.7 / 22.9 | Mirrors `/sbi-credit-card-settlement-email-id-and-number`, which ranks 5–10. Only publish contact details from HDFC's official site, linked. Cover letter and NOC in a section. |
| 4 | `/icici-credit-card-settlement-percentage` | "icici (bank) credit card settlement percentage" | 269 | pos 7.6 | pos 8.6 | CredSettle already leads with a non-dedicated page. A data-led page should reach the top 3. |

### Tier 2: lane A, AMA already in its top 10 (decide on overlap)

| # | Proposed slug | Demand | CredSettle | AMA | Note |
|---|---|---|---|---|---|
| 5 | `/axis-bank-credit-card-settlement-percentage` | 434 | pos 11.8 | pos 8.4 | Add a section for Axis letter-format queries (323 across Axis/ICICI/SBI letters, AMA pos 12). |
| 6 | `/sbi-card-settlement-percentage` | 441 | pos 11.0 | pos 6.0 | Builds on CredSettle's SBI Card contact page. Clear overlap with AMA. |

### Tier 3: lane C app lenders (real demand, but AMA ranks top 10 on all of them)

Plan rule: app-lender pages must frame the funnel around **total** debt across apps, cards and personal loans (₹3L floor).

| # | Proposed slug | Demand | CredSettle | AMA | Note |
|---|---|---|---|---|---|
| 7 | `/kreditbee-loan-settlement` | 639 | pos 7.4 | pos 6.9 | CredSettle already owns the KreditBee recovery and home-visit pages. This is the settlement-intent sibling. |
| 8 | `/moneyview-loan-settlement` | 687 | 107 impr, pos 8.7 | pos 6.8 | No CredSettle page. Includes "money view settlement percentage". |
| 9 | `/ram-fincorp-loan-settlement` | 609 | pos 9.5 | pos 6.7 | Includes "kaise kare" variants, answered in English (plan rule 5). |
| 10 | `/navi-loan-settlement-letter` | **1,161** | pos 7.4 | pos 4.4 | Largest app-lender cluster, but AMA already ranks 2–5. Mostly competes with AMA, so build it only if the owner accepts that. |

### Not recommended as new pages

- **"Credit card settlement agency / company"** (AMA 848 impressions, CredSettle position 31): **8 existing root pages** already target it (e.g. `/find-reputable-agencies-that-help-settle-credit-card-debt-in-india`, `/top-rated-loan-settlement-agencies-in-india-for-reducing-credit-card-debt`). A ninth would add to the cannibalisation. Instead, choose one primary and point internal links at it (owner decision, since the pages are frozen).
- **Generic "credit card settlement / process / debt settlement"** (2,451 impressions, position 58): already covered by `/credit-card-settlement`, `/services/credit-card-settlement` and a resources article. The fix is consolidation, not another page.
- **Generic "loan settlement agency / company in India"**: AMA's flagship lane per the plan.
- **Other PSU OTS trackers** (Central Bank, Bank of India, IOB, UCO, Bank of Maharashtra, Punjab & Sind): almost no demand in either property yet. Re-check in January, when OTS season peaks. The IDBI "written off loans recovery" query (317 impressions) is a single news-driven query.
- **App-lender contact pages** (Rupee112 nodal officer email, 562 AMA impressions; mPokket customer care, 101): only if the lender publishes them officially, and low priority.
- **Loan-app harassment complaint numbers** (544): harassment-first is AMA's lane.
- **Hindi / Hinglish variants** ("kitne percent", "kaise kare"): no language split (plan rule 5). The English pages above should answer them.

## 4. Suggested next steps

1. Build Tier 1 in order, one page per commit, logged in `issues/seo_change_log.md`. Each needs at least 3 inbound links from existing pages, plus sitemap and HTML-sitemap entries; the sitemap collector and HTML sitemap pick these up once added. Then run `npm run sitemap:lastmod`.
2. Decide on Tier 2 and Tier 3 overlap with AMA, since the plan's KPI targets less than 20% of new-page clicks coming from queries where AMA is in the top 10.
3. Switch the apex redirect to 308 in Vercel.
4. Re-run this review around 26 Dec. That's a full 28-day window, which also gives Core Web Vitals field data its first fair read.
