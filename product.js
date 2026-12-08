// Product page: reads ?id=... from the address and fills the page from PRODUCTS (products.js)
const id = new URLSearchParams(location.search).get("id");
const p = PRODUCTS.find(x => x.id === id);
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

if (!p){
  $("pdp").hidden = true;
  $("not-found").hidden = false;
} else {
  document.title = `${p.name} | PormaTika`;
  $("crumb-cat").innerHTML = `<a href="products.html?category=${encodeURIComponent(p.category)}">${p.category}</a>`;
  $("crumb-name").textContent = p.name;
  $("p-img").src = `img/${p.img}.jpg`;
  $("p-img").alt = p.name;
  $("p-name").textContent = p.name;
  $("p-rating").innerHTML = `${starsHTML(p.rating)}<span>${p.rating.toFixed(1)}/5</span>`;
  $("p-price").innerHTML = peso(p.price) + (p.was ? `<s>${peso(p.was)}</s><span class="off-pill">-${Math.round((1 - p.price / p.was) * 100)}%</span>` : "");
  $("p-desc").textContent = p.desc;

  // Colors
  let color = p.colors[0].name;
  $("color-name").textContent = color;
  p.colors.forEach(c => { if (c.img) new Image().src = `img/${c.img}.jpg`; }); // preload color photos
  $("swatches").innerHTML = p.colors.map((c, i) =>
    `<button class="swatch" style="background:${c.hex}" aria-label="${c.name}" aria-pressed="${i === 0}" data-color="${c.name}"></button>`).join("");
  $("swatches").onclick = e => {
    const b = e.target.closest(".swatch"); if (!b) return;
    color = b.dataset.color; $("color-name").textContent = color;
    const c = p.colors.find(x => x.name === color);
    if (c && c.img) $("p-img").src = `img/${c.img}.jpg`;
    $("swatches").querySelectorAll(".swatch").forEach(s => s.setAttribute("aria-pressed", s === b));
  };

  // Sizes (customer must pick one)
  let size = null;
  $("sizes").innerHTML = p.sizes.map(s => `<button class="size" aria-pressed="false" data-size="${s}">${s}</button>`).join("");
  $("sizes").onclick = e => {
    const b = e.target.closest(".size"); if (!b) return;
    size = b.dataset.size; $("size-error").textContent = "";
    $("sizes").querySelectorAll(".size").forEach(s => s.setAttribute("aria-pressed", s === b));
  };

  // Quantity
  const clamp = v => Math.min(20, Math.max(1, parseInt(v) || 1));
  $("minus").onclick = () => $("qty").value = clamp($("qty").value - 1);
  $("plus").onclick = () => $("qty").value = clamp(+$("qty").value + 1);
  $("qty").onchange = () => $("qty").value = clamp($("qty").value);

  // Add to cart
  $("add").onclick = () => {
    if (!size){ $("size-error").textContent = "Please choose a size first."; return; }
    const q = clamp($("qty").value);
    addToCart(p.id, color, size, q);
    toast(`Added ${q} × ${p.name} (${color}, ${size}) to your cart`);
  };

  // Tabs
  $("tab-details").innerHTML = `<h3>About this item</h3><ul>${p.details.map(d => `<li>${d}</li>`).join("")}</ul>`;
  const isPants = ["Jeans", "Shorts"].includes(p.category);
  $("tab-guide").innerHTML = isPants
    ? `<div class="table-wrap"><table class="guide"><thead><tr><th>Size</th><th>Waist (in)</th><th>Hip (in)</th><th>Inseam (in)</th></tr></thead><tbody>
        <tr><td>28</td><td>28–29</td><td>36</td><td>30</td></tr><tr><td>30</td><td>30–31</td><td>38</td><td>30</td></tr>
        <tr><td>32</td><td>32–33</td><td>40</td><td>31</td></tr><tr><td>34</td><td>34–35</td><td>42</td><td>31</td></tr>
        <tr><td>36</td><td>36–37</td><td>44</td><td>32</td></tr></tbody></table></div>
       <p class="guide-note">Sample measurements. Replace with PormaTika's actual sizing.</p>`
    : `<div class="table-wrap"><table class="guide"><thead><tr><th>Size</th><th>Chest (in)</th><th>Length (in)</th><th>Shoulder (in)</th></tr></thead><tbody>
        <tr><td>XS</td><td>36</td><td>26</td><td>16</td></tr><tr><td>S</td><td>38</td><td>27</td><td>17</td></tr>
        <tr><td>M</td><td>40</td><td>28</td><td>18</td></tr><tr><td>L</td><td>42</td><td>29</td><td>19</td></tr>
        <tr><td>XL</td><td>44</td><td>30</td><td>20</td></tr><tr><td>2XL</td><td>46</td><td>31</td><td>21</td></tr></tbody></table></div>
       <p class="guide-note">Sample measurements. Replace with PormaTika's actual sizing.</p>`;

  // Reviews tab: this product's reviews from reviews-data.js
  const mine = (typeof REVIEWS !== "undefined" ? REVIEWS : []).filter(r => r.product === p.id).sort((x, y) => y.date.localeCompare(x.date));
  const avg = mine.length ? mine.reduce((t, r) => t + r.rating, 0) / mine.length : p.rating;
  const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const check = '<svg viewBox="0 0 24 24" aria-label="Verified buyer"><circle cx="12" cy="12" r="10" fill="#01AB31"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.2"/></svg>';
  $("tab-reviews").innerHTML = `<div class="rev-sum">${starsHTML(avg)}<b>${avg.toFixed(1)}/5</b><span>(${mine.length} reviews)</span></div>
    <div class="rev-grid">${mine.slice(0, 4).map(v => `<article class="review">${starsHTML(v.rating)}<div class="who">${v.name}${check}</div><p>“${v.text}”</p><span class="meta">Posted on ${fmtDate(v.date)} · Size ${v.size}</span></article>`).join("") || "<p>No reviews yet.</p>"}</div>
    ${mine.length ? `<p class="rev-all-link"><a class="btn btn-ghost" href="reviews.html?product=${p.id}">See all ${mine.length} reviews</a></p>` : ""}`;

  document.querySelector(".tabs").onclick = e => {
    const b = e.target.closest("[data-tab]"); if (!b) return;
    showTab(b.dataset.tab);
  };
  function showTab(name){
    document.querySelectorAll(".tabs button").forEach(t => t.setAttribute("aria-selected", t.dataset.tab === name));
    ["details", "guide", "reviews"].forEach(n => $("tab-" + n).hidden = n !== name);
  }
  $("open-guide").onclick = () => { showTab("guide"); document.querySelector(".tabs").scrollIntoView({behavior: "smooth"}); };

  // You might also like: same category first, then others
  const others = PRODUCTS.filter(x => x.id !== p.id);
  const related = [...others.filter(x => x.category === p.category), ...others.filter(x => x.category !== p.category)].slice(0, 4);
  $("related").innerHTML = related.map(productCard).join("");
}
