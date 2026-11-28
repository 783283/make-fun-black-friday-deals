# Friday Finder: dossier

## What it is

An original static deal-finder site in a desktop browser and on a phone,
from static files, with no network request. It lists 31 real Black Friday
and Cyber Monday deals at 8 stores, every price read by the agent on
Nov 27, 2026 (2:30 PM CST) at the store or in a deals source that names
the store. Each deal shows its product, store, sale price, usual price,
discount, the saving in dollars, when its price was checked, where it was
read, and a link to the product at that store — plus an honest verdict on
whether it is really a deal.

## The verdict signal

Every deal carries one of five verdicts, computed from its discount and
from what the source said about the price:

- **New low** — a source called the price the floor/lowest this season
  (only one deal earns this: Apple AirPods Pro 3 at $149 on Amazon).
- **Strong deal** — 40% off or more (19 deals).
- **Good deal** — 30–39% off (3 deals).
- **Decent deal** — 20–29% off (6 deals).
- **Routine sale** — under 20% off (2 deals: the MacBook Air at 19% off
  and the iPhone 17 Pro at 8% off — real savings, but not deep cuts, and
  the site says so).

The deal page explains the verdict in a sentence of evidence ("Why this
verdict"), including the sale's terms where they matter (Best Buy
doorbusters run through Nov 28; streaming prices are intro prices for new
and eligible returning subscribers, for a stated number of months).

## Finding the best deal first

- The list opens sorted by biggest discount; the sort control also offers
  biggest saving in dollars, lowest price, highest price and name A–Z.
- Search matches product, store and category as you type; filters cover
  category (11), store (8) and minimum discount (20/30/40/50%+). The
  count line always says how many of the 31 deals match.
- One cross-store comparison is shown where the agent found it: AirPods
  Pro 3 is $149 at Amazon against $179 at Walmart and $179.99 at Best
  Buy, so the deal page notes Amazon is $30 cheaper.

## The deals

9 at Best Buy, 15 at Amazon, 2 at Walmart, and 5 streaming subscriptions
(Disney+, Apple TV, Paramount+, Peacock, YouTube TV). Categories: Audio,
Gaming, Home, Laptops, Phones, Smart home, Streaming, Streaming devices,
Tablets, Toys, TVs. Every price was read on Nov 27, 2026 from one of:
iddeya's Black Friday 2026 deals roundup (published Nov 27, 2026),
TechResearchOnline's Black Friday Sales 2026 (Nov 27, 2026), Tom's
Guide's "30 Black Friday deals under $30" and its Black Friday streaming
deals (via Hushread/MultiKhabar, updated Nov 26, 2026), Medium's "Black
Friday 2026 Without the Noise" (Nov 26, 2026), and USA Today's "The 19
best Black Friday sales" (updated Nov 27, 2026). Store links are the
store's own search pages for the product (the kit starter's own pattern),
or the streaming service's home page for a subscription. Prices that
only appeared in a single source older than a week, or that conflicted
between sources, were left out rather than listed.

## How the screenshot requirements are met

- **The list at its best** — screenshot `1-deals.jpg` (cover): the full
  filter bar, the count ("Showing 31 of 31 deals"), the verdict key and
  two complete deal cards with prices, discounts, verdicts, check times
  and sources.
- **One deal in full** — screenshot `2-deal.jpg`: the AirPods Pro 3
  page with its New low verdict, the evidence, the cross-store note and
  the full fact table (store, category, both prices, discount, check
  time, source).
- **Filters visibly working** — screenshot `3-filters.jpg`: category
  TVs and "30% off or more" selected, "Showing 3 of 31 deals matching
  your filters", three TV deals shown.
- **A phone's size** — screenshot `4-deal-phone.jpg` (390 x 844): the
  same deal page in a single column, filters stacked, type readable.

## Structure

- `app/index.html` — the page; loads the site as ES modules.
- `app/main.js` — boot, hash routing, live filtering (`#/` the list,
  `#/?q=…&category=…&store=…&min=…&sort=…` a filtered list,
  `#/deal/<id>` one deal), `window.__shotReady` for screenshots.
- `app/filters.js` — the pure filter/sort logic: `discountOf`,
  `savingOf`, `verdictOf`, `filterDeals`, `stateFromHash`,
  `hashForState`, plus the `CATEGORIES`, `STORES` and `SORTS` lists.
- `app/views.js` — the list and deal-page HTML: `card`, `list`,
  `deal`, `missing`, with every value escaped.
- `app/data.js` — the 31 deals, each with id, title, store, category,
  sale and usual price, store link, check time, source, verdict and
  evidence.
- `app/style.css` — the site's own look: warm paper background, ink
  text, amber accent, card grid (two columns on desktop, one on a
  phone).
- `main.ts` — the hand-in program; copies `app/` and `screenshots/`
  to `/output` and writes `dossier.json` with the vendored library.
- `vendor/makefun-frontend.ts` — the kit's dossier library, copied
  unchanged (sha256
  `4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240`).
- `serve.ts` — the kit starter's tiny static server for local testing.
- `shots.json` — the four screenshot scenes and their URLs.

## Vendored code

Only `vendor/makefun-frontend.ts`, the kit's own dossier library,
copied unchanged. Everything else is written for this entry; no
framework, no library, no copied text or images.

## Speed

First load is 6 files, 9,843 bytes gzip-9 (31,959 raw). No `import()`
after the first load, no fonts, no images, no network requests at all:
the whole site is its own files.
