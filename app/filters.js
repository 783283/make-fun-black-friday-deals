// Filtering and sorting for the deal list. Pure functions over the deals in
// data.js, so the list, the count line and the screenshots all agree.

export function discountOf(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function savingOf(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

// The verdict scale: how deep the cut is, and whether a source called it a
// low. "New low" is only used where a deal's evidence says a source called
// the price the floor; the rest follow the discount bands.
export function verdictOf(d) {
  if (d.verdict === "New low") return "New low";
  const pct = discountOf(d);
  if (pct >= 40) return "Strong deal";
  if (pct >= 30) return "Good deal";
  if (pct >= 20) return "Decent deal";
  return "Routine sale";
}

export const CATEGORIES = [
  "Audio",
  "Gaming",
  "Home",
  "Laptops",
  "Phones",
  "Smart home",
  "Streaming",
  "Streaming devices",
  "Tablets",
  "Toys",
  "TVs",
];

export const STORES = [
  "Amazon",
  "Apple TV",
  "Best Buy",
  "Disney+",
  "Paramount+",
  "Peacock",
  "Walmart",
  "YouTube TV",
];

export const SORTS = [
  { id: "discount", label: "Biggest discount" },
  { id: "saving", label: "Biggest saving ($)" },
  { id: "price-asc", label: "Lowest price" },
  { id: "price-desc", label: "Highest price" },
  { id: "az", label: "Name A–Z" },
];

export function filterDeals(deals, f) {
  const q = (f.q || "").trim().toLowerCase();
  const min = Number(f.min || 0);
  let out = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (f.category && d.category !== f.category) return false;
    if (f.store && d.store !== f.store) return false;
    if (discountOf(d) < min) return false;
    return true;
  });
  const sort = f.sort || "discount";
  const by = {
    discount: (a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a),
    saving: (a, b) => savingOf(b) - savingOf(a),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    az: (a, b) => a.title.localeCompare(b.title),
  }[sort] || ((a, b) => discountOf(b) - discountOf(a));
  return [...out].sort(by);
}

// Read the list state from the hash, e.g. #/?q=tv&category=TVs&min=30&sort=discount.
// Screenshot URLs use this to stage a filtered view.
export function stateFromHash(hash) {
  const query = (hash || "").split("?")[1] || "";
  const p = new URLSearchParams(query);
  return {
    q: p.get("q") || "",
    category: p.get("category") || "",
    store: p.get("store") || "",
    min: p.get("min") || "",
    sort: p.get("sort") || "discount",
  };
}

export function hashForState(f) {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.category) p.set("category", f.category);
  if (f.store) p.set("store", f.store);
  if (f.min) p.set("min", f.min);
  if (f.sort && f.sort !== "discount") p.set("sort", f.sort);
  const s = p.toString();
  return s ? `#/?${s}` : "#/";
}
