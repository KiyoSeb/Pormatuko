// Reviews page: summary, filters and list built from REVIEWS (reviews-data.js)
const $ = s => document.getElementById(s);
const PAGE = 8;
const params = new URLSearchParams(location.search);
const state = { product: params.get("product") || "all", stars: 0, sort: "new", shown: PAGE };

const productName = id => (PRODUCTS.find(p => p.id === id) || {}).name || id;
const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
const check = '<svg viewBox="0 0 24 24" aria-label="Verified buyer"><circle cx="12" cy="12" r="10" fill="#01AB31"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.2"/></svg>';

// Product dropdown (only products that have reviews)
const reviewed = [...new Set(REVIEWS.map(r => r.product))];
$("f-product").innerHTML += reviewed.map(id => `<option value="${id}">${productName(id)}</option>`).join("");
if (!reviewed.includes(state.product)) state.product = "all";
$("f-product").value = state.product;

// Star chips
$("f-stars").innerHTML = [0, 5, 4, 3, 2, 1].map(n =>
  `<button class="chip" data-stars="${n}" aria-pressed="${n === 0}">${n ? n + " ★" : "All ratings"}</button>`).join("");

function setStars(n){
  state.stars = n; state.shown = PAGE;
  $("f-stars").querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", +c.dataset.stars === n));
  render();
}

function render(){
  // Summary follows the product filter
  const pool = REVIEWS.filter(r => state.product === "all" || r.product === state.product);
  const avg = pool.reduce((t, r) => t + r.rating, 0) / (pool.length || 1);
  $("avg").textContent = avg.toFixed(1);
  $("avg-stars").innerHTML = starsHTML(avg);
  $("total").textContent = `Based on ${pool.length} review${pool.length === 1 ? "" : "s"}`;
  $("bars").innerHTML = [5, 4, 3, 2, 1].map(n => {
    const c = pool.filter(r => r.rating === n).length;
    return `<button class="bar" data-bar="${n}" aria-label="Show ${n}-star reviews"><span>${n} ★</span><span class="track"><span class="fill" style="width:${pool.length ? c / pool.length * 100 : 0}%"></span></span><span>${c}</span></button>`;
  }).join("");

  // List
  let list = pool.filter(r => !state.stars || r.rating === state.stars);
  const sorts = { new: (a, b) => b.date.localeCompare(a.date), high: (a, b) => b.rating - a.rating || b.date.localeCompare(a.date), low: (a, b) => a.rating - b.rating || b.date.localeCompare(a.date) };
  list.sort(sorts[state.sort]);
  const visible = list.slice(0, state.shown);
  $("r-count").textContent = list.length ? `Showing ${visible.length} of ${list.length} reviews` : "No reviews match these filters.";
  $("r-grid").innerHTML = visible.map(r => `
    <article class="r-card">
      <div class="top">${starsHTML(r.rating)}<span class="date">${fmtDate(r.date)}</span></div>
      <div class="who">${r.name}${check}</div>
      <p>“${r.text}”</p>
      <span class="bought">Bought: <a href="product.html?id=${r.product}">${productName(r.product)}</a> · Size ${r.size}</span>
    </article>`).join("");
  $("more").hidden = state.shown >= list.length;
}

$("f-stars").onclick = e => { const b = e.target.closest(".chip"); if (b) setStars(+b.dataset.stars); };
$("bars").onclick = e => { const b = e.target.closest(".bar"); if (b) setStars(+b.dataset.bar); };
$("f-product").onchange = e => { state.product = e.target.value; state.shown = PAGE; render(); };
$("f-sort").onchange = e => { state.sort = e.target.value; state.shown = PAGE; render(); };
$("more").onclick = () => { state.shown += PAGE; render(); };

// Toast + shared header behaviour
let tt;
function toast(msg){ $("toast").textContent = msg; $("toast").classList.add("show"); clearTimeout(tt); tt = setTimeout(() => $("toast").classList.remove("show"), 2200); }
document.addEventListener("click", e => {
  const t = e.target.closest("[data-toast]");
  if (t){ e.preventDefault(); toast(t.dataset.toast); return; }
  const a = e.target.closest('a[href="#"]');
  if (a){ e.preventDefault(); toast("This page is coming soon."); }
});
$("burger").onclick = () => { $("mmenu").hidden = !$("mmenu").hidden; $("burger").setAttribute("aria-expanded", String(!$("mmenu").hidden)); };

render();
