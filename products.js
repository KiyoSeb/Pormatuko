// PormaTika product list — shared by every page.
// To add a product, copy one block and change the values.
// Each color has its own photo ("img"), shown when the customer picks that color.
// The Products page filters (categories, price range, sizes) are built from this list automatically. "id" must be unique (used in product.html?id=...).
const PRODUCTS = [
  {
    id: "stellar-identity-tee", name: "Stellar Identity Tee", category: "T-shirts",
    img: "p-stellar-black", rating: 4.8, reviews: 6, price: 699,
    colors: [{name: "Midnight Black", hex: "#111111", img: "p-stellar-black"}, {name: "Washed Charcoal", hex: "#3d3d3d", img: "p-stellar-charcoal"}],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    desc: "Introducing the PORMATIKA Stellar Identity Tee, a statement piece inspired by the beauty of the stars and the confidence of individuality. Featuring our signature celestial emblem, bold repeated typography, and a striking back graphic, this oversized tee combines modern streetwear aesthetics with a clean monochrome identity. Designed for everyday comfort and effortless style, it represents confidence, originality, and a style that never fades.",
    details: ["Oversized fit", "Front: celestial emblem chest print", "Back: repeated PORMATIKA typography with tagline", "Wash inside out, cold"]
  },
  {
    id: "purr-matika", name: "Purr-Matika", category: "T-shirts",
    img: "p-purr-black", rating: 5.0, reviews: 5, price: 549,
    colors: [{name: "Black", hex: "#1c1c1c", img: "p-purr-black"}, {name: "Cream White", hex: "#e8dfcf", img: "p-purr-cream"}, {name: "Charcoal Grey", hex: "#4a4a4a", img: "p-purr-charcoal"}],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    desc: "Meet Freya, Kharl's black-and-white cat and PormaTika's unofficial mascot. The back is a full collage of Freya with chrome PORMATIKA lettering and purple sparkles, while the front keeps it clean with a small Freya silhouette under our sparkle logo.",
    details: ["Oversized fit", "Washed, vintage-look finish", "Front: small Freya chest print · Back: full Freya collage", "Wash inside out, cold"]
  },
  {
    id: "langit-tee", name: "adRIZZian tee", category: "T-shirts",
    img: "p-langit-black", rating: 4.8, reviews: 6, price: 549,
    colors: [{name: "Black", hex: "#1c1c1c", img: "p-langit-black"}, {name: "Grey", hex: "#5a5a5a", img: "p-langit-grey"}, {name: "Cream White", hex: "#e6e3dd", img: "p-langit-cream"}],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    desc: "Adrian's upward gaze, printed in black and white and framed by thorny chrome lines and small sparkles, with PORMATIKA lettering underneath. A quiet, confident statement piece.",
    details: ["Oversized fit", "Washed, vintage-look finish", "Front print: portrait of Adrian with PORMATIKA lettering", "Part of the Faces of PormaTika series", "Wash inside out, cold"]
  },
  {
    id: "kalmado-tee", name: "jay ian'T PLAY tee", category: "T-shirts",
    img: "p-kalmado-black", rating: 4.7, reviews: 6, price: 549,
    colors: [{name: "Black", hex: "#1c1c1c", img: "p-kalmado-black"}, {name: "Grey", hex: "#5a5a5a", img: "p-kalmado-grey"}, {name: "Cream White", hex: "#e6e3dd", img: "p-kalmado-cream"}],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    desc: "Jay Ian, relaxed and glancing off to the side, printed in monochrome above the chrome PORMATIKA lettering. For days when your style does the talking.",
    details: ["Oversized fit", "Washed, vintage-look finish", "Front print: portrait of Jay Ian with PORMATIKA lettering", "Part of the Faces of PormaTika series", "Wash inside out, cold"]
  },
  {
    id: "usok-tee", name: "jeniemayZING tee", category: "T-shirts",
    img: "p-usok-black", rating: 4.8, reviews: 6, price: 549,
    colors: [{name: "Black", hex: "#1c1c1c", img: "p-usok-black"}, {name: "Grey", hex: "#5a5a5a", img: "p-usok-grey"}, {name: "Cream White", hex: "#e6e3dd", img: "p-usok-cream"}],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    desc: "Jeniemay's portrait wrapped in curling smoke and sparkles for a moody, dreamy look, with sharp chrome PORMATIKA lettering below.",
    details: ["Oversized fit", "Washed, vintage-look finish", "Front print: portrait of Jeniemay with PORMATIKA lettering", "Part of the Faces of PormaTika series", "Wash inside out, cold"]
  },
  {
    id: "tamis-tee", name: "prinSHEESH tee", category: "T-shirts",
    img: "p-tamis-black", rating: 4.8, reviews: 6, price: 549,
    colors: [{name: "Black", hex: "#1c1c1c", img: "p-tamis-black"}, {name: "Grey", hex: "#5a5a5a", img: "p-tamis-grey"}, {name: "Cream White", hex: "#e6e3dd", img: "p-tamis-cream"}],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    desc: "Princess, with a soft smile and tilted head, surrounded by cracks of light and star sparkles above the PORMATIKA lettering. Soft face, bold shirt.",
    details: ["Oversized fit", "Washed, vintage-look finish", "Front print: portrait of Princess with PORMATIKA lettering", "Part of the Faces of PormaTika series", "Wash inside out, cold"]
  },
  {
    id: "tingin-tee", name: "riCH tee", category: "T-shirts",
    img: "p-tingin-black", rating: 4.5, reviews: 6, price: 549,
    colors: [{name: "Black", hex: "#1c1c1c", img: "p-tingin-black"}, {name: "Grey", hex: "#5a5a5a", img: "p-tingin-grey"}, {name: "Cream White", hex: "#e6e3dd", img: "p-tingin-cream"}],
    sizes: ["XS", "S", "M", "L", "XL", "2XL"],
    desc: "Ri's straight-to-camera gaze printed on a washed-look tee with PORMATIKA lettering underneath. Simple, direct and hard to ignore.",
    details: ["Oversized fit", "Washed, vintage-look finish", "Front print: portrait of Ri with PORMATIKA lettering", "Part of the Faces of PormaTika series", "Wash inside out, cold"]
  },
];

// ---------- Helpers shared by every page ----------
const peso = n => "₱" + n.toLocaleString("en-PH");

function starsHTML(r){
  let s = "";
  for (let i = 1; i <= 5; i++) s += i <= Math.round(r) ? "★" : '<span class="off">★</span>';
  return `<span class="stars" aria-hidden="true">${s}</span>`;
}

function productCard(p){
  const off = p.was ? `<s>${peso(p.was)}</s><span class="off-pill">-${Math.round((1 - p.price / p.was) * 100)}%</span>` : "";
  return `<a class="card" href="product.html?id=${p.id}">
    <div class="ph"><img src="img/${p.img}.jpg" alt="${p.name}" loading="lazy"></div>
    <h3>${p.name}</h3>
    <div class="rating">${starsHTML(p.rating)}<span>${p.rating.toFixed(1)}/5</span></div>
    <div class="price">${peso(p.price)}${off}</div>
  </a>`;
}

// ---------- Cart (saved in this browser) ----------
const CART_KEY = "pormatika-cart";
function getCart(){
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
}
function saveCart(cart){
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  updateCartBadge();
}
function addToCart(id, color, size, qty){
  const cart = getCart();
  const line = cart.find(l => l.id === id && l.color === color && l.size === size);
  if (line) line.qty += qty; else cart.push({id, color, size, qty});
  saveCart(cart);
}
function updateCartBadge(){
  const b = document.getElementById("cart-n");
  if (!b) return;
  const n = getCart().reduce((t, l) => t + l.qty, 0);
  b.textContent = n; b.dataset.n = n;
}
document.addEventListener("DOMContentLoaded", updateCartBadge);

// Header search (desktop): press Enter to search on the Products page
document.addEventListener("DOMContentLoaded", () => {
  const q = document.getElementById("q");
  if (!q) return;
  q.addEventListener("keydown", e => {
    if (e.key === "Enter" && q.value.trim()) location.href = "products.html?q=" + encodeURIComponent(q.value.trim());
  });
});
