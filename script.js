// Top Selling: list the product ids (from products.js) to show on the homepage
const TOP_SELLING = ["stellar-identity-tee", "purr-matika", "langit-tee", "tamis-tee"];
const reviews = [
  {name:"Sarah M.", rating:5, text:"Ang ganda ng quality! Malambot yung tela at sakto yung fit. Nag-order ulit ako ng dalawa pang shirts."},
  {name:"Alex K.", rating:5, text:"Hirap akong maghanap ng damit na bagay sa style ko until I found PormaTika. Swak sa lahat ng lakad, from office to gimik."},
  {name:"James L.", rating:5, text:"Fast delivery, maayos yung packaging, at exactly like the photos. Solid din yung COD option."},
  {name:"Mooen R.", rating:4, text:"Love the print quality. Oversized talaga kaya check the size guide muna. Babalik ako for the next drop."},
  {name:"Bea T.", rating:5, text:"Sobrang dami ng compliments nung sinuot ko yung tee. Matikas talaga!"}
];
document.getElementById("row-top").innerHTML = TOP_SELLING.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean).map(productCard).join("");
const check = '<svg viewBox="0 0 24 24" aria-label="Verified buyer"><circle cx="12" cy="12" r="10" fill="#01AB31"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.2"/></svg>';
document.getElementById("rail").innerHTML = reviews.map(r =>
  `<article class="review">${starsHTML(r.rating)}<div class="who">${r.name}${check}</div><p>“${r.text}”</p><span class="meta">Sample review</span></article>`).join("");

// Marquee: duplicate items for a seamless loop
const mq = document.getElementById("marquee"); mq.innerHTML += mq.innerHTML;

// Toast
const toastEl = document.getElementById("toast"); let tt;
function toast(msg){ toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(tt); tt = setTimeout(()=>toastEl.classList.remove("show"), 2200); }
document.addEventListener("click", e => {
  const t = e.target.closest("[data-toast]");
  if (t){ e.preventDefault(); toast(t.dataset.toast); }
  const a = e.target.closest('a[href="#"]');
  if (a && !t){ e.preventDefault(); toast("This page is coming soon."); }
});

// Announcement close

// Mobile menu
const burger = document.getElementById("burger"), mm = document.getElementById("mmenu");
burger.onclick = () => { mm.hidden = !mm.hidden; burger.setAttribute("aria-expanded", String(!mm.hidden)); };
mm.addEventListener("click", e => { if (e.target.tagName === "A"){ mm.hidden = true; burger.setAttribute("aria-expanded","false"); } });

// Nav border on scroll
const nav = document.getElementById("nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), {passive:true});

// Newsletter
document.getElementById("news-form").addEventListener("submit", e => {
  e.preventDefault();
  const v = document.getElementById("email").value.trim(), msg = document.getElementById("news-msg");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ msg.textContent = "Enter a valid email, like juan@email.com."; return; }
  msg.textContent = `Salamat! ${v} is on the list. (Demo only, no email is sent yet.)`;
  e.target.reset();
});
