// Products page: filter, search and sort PRODUCTS (from products.js)
const $ = s => document.getElementById(s);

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

// ----- Filter state (category and search can come from the address, e.g. products.html?category=T-shirts or ?q=shirt)
const params = new URLSearchParams(location.search);
const maxPrice = Math.ceil(Math.max(...PRODUCTS.map(p => p.price)) / 50) * 50;
const state = {
  category: params.get("category") || "All",
  price: maxPrice,
  sizes: new Set(),
  sale: false,
  q: params.get("q") || "",
  sort: "popular"
};

// Build category list with counts
const cats = ["All", ...new Set(PRODUCTS.map(p => p.category))];
$("f-cats").innerHTML = cats.map(c => {
  const n = c === "All" ? PRODUCTS.length : PRODUCTS.filter(p => p.category === c).length;
  return `<button class="f-cat" data-cat="${c}" aria-pressed="${c === state.category}">${c === "All" ? "All products" : c}<span>${n}</span></button>`;
}).join("");

// Price slider
const minPrice = Math.floor(Math.min(...PRODUCTS.map(p => p.price)) / 50) * 50;
$("f-price").min = minPrice; $("f-price").max = maxPrice; $("f-price").value = maxPrice;

// Hide filters that would do nothing with the current products
if (cats.length <= 2) $("f-cats").closest(".f-group").hidden = true;          // only one category
if (!PRODUCTS.some(p => p.was)) $("f-sale").closest(".f-group").hidden = true; // nothing on sale
$("price-out").textContent = peso(maxPrice);

// Size chips: tops first, then waist sizes
const sizeOrder = ["XS", "S", "M", "L", "XL", "2XL"];
const allSizes = [...new Set(PRODUCTS.flatMap(p => p.sizes))]
  .sort((a, b) => (isNaN(a) ? sizeOrder.indexOf(a) : 100 + +a) - (isNaN(b) ? sizeOrder.indexOf(b) : 100 + +b));
$("f-sizes").innerHTML = allSizes.map(s => `<button class="chip" data-size="${s}" aria-pressed="false">${s}</button>`).join("");

$("r-q").value = state.q;

// ----- Render
function render(){
  const q = state.q.trim().toLowerCase();
  let list = PRODUCTS.filter(p =>
    (state.category === "All" || p.category === state.category) &&
    p.price <= state.price &&
    (!state.sizes.size || p.sizes.some(s => state.sizes.has(s))) &&
    (!state.sale || p.was) &&
    (!q || (p.name + " " + p.category + " " + p.colors.map(c => c.name).join(" ")).toLowerCase().includes(q))
  );
  const sorters = {
    popular: (a, b) => b.reviews - a.reviews,
    rating: (a, b) => b.rating - a.rating,
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price
  };
  list.sort(sorters[state.sort]);

  $("r-title").textContent = state.category === "All" ? "All Products" : state.category;
  $("r-count").textContent = `Showing ${list.length} of ${PRODUCTS.length} products`;
  $("p-grid").innerHTML = list.map(productCard).join("");
  $("p-grid").hidden = !list.length;
  $("empty").hidden = !!list.length;

  const active = (state.category !== "All") + (state.price < maxPrice) + state.sizes.size + state.sale;
  $("f-num").textContent = active || "";
  $("f-apply").textContent = `Show ${list.length} result${list.length === 1 ? "" : "s"}`;
}

// ----- Events
$("f-cats").onclick = e => {
  const b = e.target.closest(".f-cat"); if (!b) return;
  state.category = b.dataset.cat;
  $("f-cats").querySelectorAll(".f-cat").forEach(x => x.setAttribute("aria-pressed", x === b));
  render();
};
$("f-price").oninput = e => { state.price = +e.target.value; $("price-out").textContent = peso(state.price); render(); };
$("f-sizes").onclick = e => {
  const b = e.target.closest(".chip"); if (!b) return;
  const s = b.dataset.size;
  state.sizes.has(s) ? state.sizes.delete(s) : state.sizes.add(s);
  b.setAttribute("aria-pressed", state.sizes.has(s));
  render();
};
$("f-sale").onchange = e => { state.sale = e.target.checked; render(); };
$("r-q").oninput = e => { state.q = e.target.value; render(); };
$("r-sort").onchange = e => { state.sort = e.target.value; render(); };

function resetAll(){
  state.category = "All"; state.price = maxPrice; state.sizes.clear(); state.sale = false; state.q = "";
  $("f-price").value = maxPrice; $("price-out").textContent = peso(maxPrice);
  $("f-sale").checked = false; $("r-q").value = "";
  $("f-cats").querySelectorAll(".f-cat").forEach(x => x.setAttribute("aria-pressed", x.dataset.cat === "All"));
  $("f-sizes").querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", "false"));
  render();
}
$("f-reset").onclick = resetAll;
$("empty-reset").onclick = resetAll;

// Phone: filters open as a bottom sheet
function sheet(open){ $("filters").classList.toggle("open", open); $("f-backdrop").hidden = !open; document.body.style.overflow = open ? "hidden" : ""; }
$("f-open").onclick = () => sheet(true);
$("f-close").onclick = () => sheet(false);
$("f-apply").onclick = () => sheet(false);
$("f-backdrop").onclick = () => sheet(false);

render();
