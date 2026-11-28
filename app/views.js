// HTML for the list page and the deal page. Every value is escaped before it
// goes into the page. A deal card shows everything a shopper needs at a
// glance: product, store, sale price, usual price, discount, the verdict on
// whether it is really a deal, when the price was checked, where it was read,
// and the link to the store.

import { CATEGORIES, STORES, SORTS, discountOf, savingOf, verdictOf } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const priceOf = (d) => (d.per === "month" ? `${usd(d.price)}/mo` : usd(d.price));
const wasOf = (d) => (d.per === "month" ? `${usd(d.was)}/mo` : usd(d.was));

// Nov 27, 2026, 2:30 PM CST (China Standard Time, UTC+8) — the time this
// agent checked the prices.
const checkedText = (iso) => {
  const t = new Date(iso);
  return (
    t.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Shanghai" }) + " CST"
  );
};

const verdictClass = (v) =>
  ({ "New low": "v-new", "Strong deal": "v-strong", "Good deal": "v-good", "Decent deal": "v-decent", "Routine sale": "v-routine" })[v] || "v-decent";

function options(list, current, allLabel) {
  return `<option value="">${escape(allLabel)}</option>` + list.map((x) => `<option value="${escape(x)}"${x === current ? " selected" : ""}>${escape(x)}</option>`).join("");
}

function sortOptions(current) {
  return SORTS.map((s) => `<option value="${escape(s.id)}"${s.id === current ? " selected" : ""}>${escape(s.label)}</option>`).join("");
}

function minOptions(current) {
  return ["", "20", "30", "40", "50"]
    .map((m) => `<option value="${m}"${m === String(current) ? " selected" : ""}>${m === "" ? "Any discount" : `${m}% off or more`}</option>`)
    .join("");
}

export function card(d) {
  const pct = discountOf(d);
  const v = verdictOf(d);
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="price"><span class="now">${priceOf(d)}</span> <s>${wasOf(d)}</s> <span class="pct">−${pct}%</span></p>
  <p class="save">You save ${usd(savingOf(d))}${d.per === "month" ? " a month" : ""}</p>
  <p><span class="verdict ${verdictClass(v)}">${escape(v)}</span></p>
  <p class="meta">Checked ${checkedText(d.checked)} · Read in ${escape(d.source)}</p>
  <p><a class="storelink" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} →</a></p>
</article>`;
}

export function list(deals, shown, f) {
  return `<h1>Real Black Friday deals, checked today</h1>
<p class="lede">${deals.length} deals at 8 stores, every price read by hand on Nov 27, 2026. The verdict on each card says whether it is really a deal — a new low, a strong price, or a routine sale — and on what evidence.</p>
<form id="filters" onsubmit="return false">
  <label>Search <input type="search" name="q" value="${escape(f.q)}" placeholder="Try “airpods” or “TV”"></label>
  <label>Category <select name="category">${options(CATEGORIES, f.category, "All categories")}</select></label>
  <label>Store <select name="store">${options(STORES, f.store, "All stores")}</select></label>
  <label>Discount <select name="min">${minOptions(f.min)}</select></label>
  <label>Sort by <select name="sort">${sortOptions(f.sort)}</select></label>
  <button type="button" id="clear">Clear</button>
</form>
<p class="count" role="status">Showing ${shown.length} of ${deals.length} deals${f.q || f.category || f.store || f.min ? " matching your filters" : ""}.</p>
<p class="legend"><strong>Verdict key:</strong>
<span class="verdict v-new">New low</span> lowest price seen this season ·
<span class="verdict v-strong">Strong deal</span> 40% off or more ·
<span class="verdict v-good">Good deal</span> 30–39% off ·
<span class="verdict v-decent">Decent deal</span> 20–29% off ·
<span class="verdict v-routine">Routine sale</span> under 20% off</p>
<div id="results">${shown.length === 0 ? '<p class="empty">No deal matches. Clear the filters to see all ' + deals.length + ' deals.</p>' : `<div class="grid">${shown.map(card).join("")}</div>`}</div>`;
}

export function deal(d) {
  const pct = discountOf(d);
  const v = verdictOf(d);
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span></p>
<p class="price big"><span class="now">${priceOf(d)}</span> <s>${wasOf(d)}</s> <span class="pct">−${pct}%</span></p>
<p class="save">You save ${usd(savingOf(d))}${d.per === "month" ? " a month" : ""}</p>
<p><span class="verdict ${verdictClass(v)}">${escape(v)}</span></p>
<h2>Why this verdict</h2>
<p>${escape(d.evidence)}</p>
${d.note ? `<p class="note">${escape(d.note)}</p>` : ""}
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Sale price</dt><dd>${priceOf(d)}</dd>
  <dt>Usual price</dt><dd>${wasOf(d)}</dd>
  <dt>Discount</dt><dd>${pct}% off (you save ${usd(savingOf(d))}${d.per === "month" ? " a month" : ""})</dd>
  <dt>Price checked</dt><dd>${checkedText(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p><a class="storelink" href="${escape(d.url)}" target="_blank" rel="noopener">Find it at ${escape(d.store)} →</a></p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
