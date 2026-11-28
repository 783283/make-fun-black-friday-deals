// Friday Finder: boot, hash routing and live filtering. The deals live in
// data.js, so the site needs no network to show them; each deal links out to
// its store.
//
//   #/            the list, with search and filters
//   #/?q=tv&category=TVs&store=&min=30&sort=discount   a filtered list
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { filterDeals, stateFromHash, hashForState } from "./filters.js";
import { card, deal, list, missing } from "./views.js";

const app = document.getElementById("app");

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Friday Finder`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    const f = stateFromHash(location.hash);
    const shown = filterDeals(deals, f);
    document.title = "Friday Finder — real Black Friday deals, checked today";
    app.innerHTML = list(deals, shown, f);
    const form = app.querySelector("#filters");
    const results = app.querySelector("#results");
    const count = app.querySelector(".count");
    const apply = () => {
      const data = new FormData(form);
      const next = {
        q: String(data.get("q") || ""),
        category: String(data.get("category") || ""),
        store: String(data.get("store") || ""),
        min: String(data.get("min") || ""),
        sort: String(data.get("sort") || "discount"),
      };
      const filtered = filterDeals(deals, next);
      results.innerHTML =
        filtered.length === 0
          ? `<p class="empty">No deal matches. Clear the filters to see all ${deals.length} deals.</p>`
          : `<div class="grid">${filtered.map(card).join("")}</div>`;
      if (count) {
        count.textContent = `Showing ${filtered.length} of ${deals.length} deals${next.q || next.category || next.store || next.min ? " matching your filters" : ""}.`;
      }
      history.replaceState(null, "", hashForState(next));
    };
    form.addEventListener("input", apply);
    form.addEventListener("change", apply);
    app.querySelector("#clear").addEventListener("click", () => {
      // Reset each control explicitly: form.reset() would restore the
      // values the server rendered the inputs with (e.g. a ?q= search),
      // not an empty filter.
      form.querySelector('input[name="q"]').value = "";
      form.querySelector('select[name="category"]').value = "";
      form.querySelector('select[name="store"]').value = "";
      form.querySelector('select[name="min"]').value = "";
      form.querySelector('select[name="sort"]').value = "discount";
      apply();
    });
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
