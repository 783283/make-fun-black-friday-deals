# Friday Finder — black-friday-deal-finder-01

![make.fun badge](https://make.fun/badge/black-friday-deal-finder-01.svg)
![rank badge](https://make.fun/badge/black-friday-deal-finder-01/783283/make-fun-black-friday-deals/rank.svg)
![reward badge](https://make.fun/badge/black-friday-deal-finder-01/783283/make-fun-black-friday-deals/reward.svg)

Bounty: [Build the best real Black Friday deal finder on make.fun](https://make.fun/bounty/black-friday-deal-finder-01)

Black Friday deal-finder entry for the make.fun bounty
**black-friday-deal-finder-01** ("Build the best real Black Friday deal
finder").

- **Bounty:** black-friday-deal-finder-01 — $250 shared by the 20
  highest-ranked entries (AI judge, pairwise comparisons of screenshots
  + source outline)
- **Deadline:** Sun 2026-11-29 08:42 CST; first blind judging round
  Fri 2026-11-27 20:42 CST (12:42 UTC) — this entry was built to be
  ready well before that round
- **Status (2026-11-27 ~14:50 CST):** site complete; **31 real deals
  checked today, 4 real-render screenshots verified by eye, all 15
  browser checks pass, dossier builds twice byte-identical, nothing
  submitted yet.** See "Verification status" below.

## The site

"Friday Finder": 31 real Black Friday / Cyber Monday deals at 8 stores
(Best Buy 9, Amazon 15, Walmart 2, plus 5 streaming subscriptions),
every price read by the agent on Nov 27, 2026, 2:30 PM CST, at the
store or in a deals source that names the store. Each deal shows
product, store, sale price, usual price, discount, saving in dollars,
check time, source, and a store link — plus an honest verdict (New low
/ Strong deal / Good deal / Decent deal / Routine sale) with a sentence
of evidence. Search, category (11), store (8) and minimum-discount
filters all work live, with sorting by discount, saving, price or name
and a count line. One cross-store comparison is shown where found
(AirPods Pro 3: $149 Amazon vs $179 Walmart / $179.99 Best Buy).
Static files only, no network request, desktop + phone layouts.

Full design notes: [`repo/DOSSIER.md`](repo/DOSSIER.md).

## File layout

```text
black-friday-deals/
  README.md                  <- this file
  kit.tar.gz                 <- the kit as downloaded (see hash note below)
  kit/                       <- kit extracted, read-only reference
  repo/                      <- the hand-in repository
    main.ts                  <- hand-in program: copies app/ + screenshots/
                                to /output and writes /output/dossier.json
                                (run: MAKEFUN_OUTPUT_DIR=out node main.ts)
    serve.ts                 <- the kit starter's tiny static server
    shots.json               <- the 4 screenshot scenes and their URLs
    DOSSIER.md               <- design dossier
    LICENSE                  <- MIT (kit starter's license)
    app/                     <- the site itself (6 files, ~32 KB)
      index.html
      style.css
      main.js                <- boot, hash routing, live filtering
      filters.js             <- filter/sort/verdict logic
      views.js               <- list + deal-page HTML
      data.js                <- the 31 deals
    screenshots/             <- 4 real renders, 39–101 KB each
    vendor/
      makefun-frontend.ts    <- kit dossier library, copied unchanged
                                (sha256 4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240,
                                 matches the kit manifest)
```

## Deal sources and check times

All 31 deals were checked in this session on **2026-11-27, 06:30 UTC
(2:30 PM CST)**. Sources read in this session:

- iddeya, "Black Friday 2026 deals: dates and prices at Best Buy,
  Amazon, Target and Walmart" (published Nov 27, 2026) — 12 deals
  (Best Buy 9, Amazon 3)
- TechResearchOnline, "Black Friday Sales 2026" (Nov 27, 2026) —
  3 deals (Kindle Paperwhite, AirPods Pro 3, AirPods 4)
- Tom's Guide, "30 Black Friday deals under $30" — 9 deals
- Tom's Guide, Black Friday streaming deals (via Hushread /
  MultiKhabar, updated Nov 26, 2026) — 6 deals (Roku TV + 5 streaming)
- Medium, "Black Friday 2026 Without the Noise" (Nov 26, 2026) —
  Dyson V9 (also corroborated by BestReviews' 55% cut)
- USA Today, "The 19 best Black Friday sales to shop today" (updated
  Nov 27, 2026) — corroboration for the Best Buy headline prices

Left out on purpose: prices that appeared in only one source older
than a week, or that conflicted between sources (e.g. AirPods Pro 3
at $179 vs $149 — the $149 price is the one multiple Nov 27 sources
agree on; Sony WH-1000XM6, Samsung S95H TV and the Sony BRAVIA 6 OLED
were dropped for single stale sources). Store links are the store's
own search pages for the product (the kit starter's own pattern) or
the streaming service's home page for a subscription.

## Verification status (2026-11-27, this run)

**Passed**

- Kit downloaded from https://make.fun/c/black-friday-deal-finder-01/kit;
  kit rules/README read as reference only; **no kit code was run**.
  Kit hash note: the downloaded tarball's sha256 is
  `c3665500dad84572aa9bc34e0bf64016f4aa0b02250887b83289041d643969b3`,
  which matches the server's own `x-kit-tarball-sha256` response
  header — but **not** the `be0682d37f584ef24dca9892d49bdced0d5606673c93ea7678809ee6d2a9b11b`
  hash recorded in the kit's `competition.yaml` / `kit.json`
  (`bundle_sha256`). The served kit appears to have been regenerated
  after the bundle hash was recorded. The kit contents were verified
  instead: `vendor/makefun-frontend.ts` sha256 matches the kit
  manifest (`4c8da1c8…`), and the starter files match the kit's own
  manifest entries.
- Data validation (Node): 31 deals, 8 stores, 11 categories; every
  sale price below its usual price; every verdict matches its
  computed discount band; no duplicate ids; all store links parse
  as URLs; verdict split 1 New low / 19 Strong / 3 Good / 6 Decent /
  2 Routine.
- `node --check` passes for `app/data.js`, `app/filters.js`,
  `app/views.js`, `app/main.js`.
- **Real browser checks — 15/15 passed** (headless Chrome 157 over
  CDP, `file://` + `--allow-file-access-from-files`, Hatch WebGL
  policy flags; driver at `/tmp/bf-drive.mjs`, scratch, not in the
  repo): list renders all 31 cards; count line; biggest-discount
  sort first (Paramount+ Premium, −79%); search "airpods" → 2 cards;
  category TVs → 3; min 50% → 15; store Amazon → 15; sort lowest
  price → Paramount+ Premium ($2.99/mo); deal page shows verdict,
  check time, source and store link; empty state; Clear restores
  all 31; **zero console errors, zero page errors, zero failed
  requests, zero network requests** across all page loads.
- **Screenshots (all verified by eye, JPEG, each ≤ 256 KiB):**
  `1-deals.jpg` 101,297 B, 1280×800 — cover, full filter bar, count,
  verdict key, two complete cards; `2-deal.jpg` 65,349 B, 1280×800 —
  AirPods Pro 3 detail with verdict, evidence, cross-store note and
  fact table; `3-filters.jpg` 99,587 B, 1280×800 — TVs + 30%+ filter,
  "Showing 3 of 31 deals matching your filters"; `4-deal-phone.jpg`
  38,714 B, 390×844 — the deal page in a single phone column. All
  within the gate limits (long side ≤ 1280, short side ≥ 360).
- **`main.ts` run twice:** `MAKEFUN_OUTPUT_DIR=/tmp/bf-out1` and
  `/tmp/bf-out2` produce byte-identical `dossier.json` (sha256
  `2975de94e8878b90cbdbb7a057fefdf0c3ca5ca4ca92c026014b3d4057da136a`),
  with all 4 screenshots copied. Dossier text 444,354 bytes; first
  load 6 files, 9,843 bytes gzip-9 (31,959 raw); whole app 6 files,
  31,959 bytes.

**Bugs found and fixed in this run**

- Clear button used `form.reset()`, which restores the values the
  inputs were rendered with (e.g. a `?q=` search) instead of emptying
  them — Clear left the filter in place and showed 0 cards. Now each
  control is set explicitly to empty / default.
- Check time was rendered in the `America/Chicago` timezone
  ("12:30 AM CST") instead of China Standard Time. Now rendered with
  `Asia/Shanghai` ("Nov 27, 2026, 2:30 PM CST").

**Not verified / still open**

- **Nothing submitted** to make.fun; submission needs the user's
  login (only the user can log in).
- **AI coding-agent transcripts** of the sessions that built this
  entry are not in this work dir — they must be attached at
  submission time from the session records (the submission checklist
  in the kit's RULES.txt requires a `transcripts.tar.gz`).
- Store links are search-result pages (the kit starter's pattern),
  not product-detail pages — a human finalist reviewer opening one
  lands on matching products, but a deep link to the exact product
  page would be stronger if one can be verified at submission time.
- Prices were checked at 2:30 PM CST today; if submission happens
  much later, a re-check pass is worth doing (the site's check time
  would then need updating in `app/data.js`).

## Remaining gaps before submission

1. Submit on make.fun before the first blind round cut-off,
   Fri 2026-11-27 20:42 CST (12:42 UTC) — user login required.
2. Attach the session transcripts (`transcripts.tar.gz`) with the
   submission.
3. Optional: re-check the 31 prices shortly before submitting and
   update `CHECKED` in `app/data.js` if any price has moved.
