// Cart page: reads the saved cart (products.js) and handles quantities, promo code and checkout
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

// ----- Settings (sample values — change to PormaTika's real rules)
const FEE_FIRST_ITEM = 50;        // delivery fee for the first item
const FEE_EXTRA_ITEM = 45;        // each additional item: ₱50 less 10%

// Demo payment details shown at checkout — replace with real ones
const PAYMENT_DETAILS = {
  "Bank Transfer": "BDO Savings · Account name: PormaTika · Account no. 0012 3456 7890 (demo)",
  "GCash": "GCash name: PormaTika · Number: 0912 345 6789 (demo)",
  "PayPal": "Send to pormatika@gmail.com (demo)"
};
const PROMO_CODES = { "PORMA20": 0.20 };   // code: discount (0.20 = 20% off)

let promo = null;

function lineInfo(l){
  const p = PRODUCTS.find(x => x.id === l.id);
  if (!p) return null;
  const c = p.colors.find(x => x.name === l.color) || p.colors[0];
  return { p, img: (c && c.img) || p.img };
}

function render(){
  const cart = getCart().filter(l => lineInfo(l));   // skip items no longer in products.js
  $("cart-full").hidden = !cart.length;
  $("cart-empty").hidden = !!cart.length || !$("cart-done").hidden;
  if (!cart.length) return;

  $("cart-list").innerHTML = cart.map((l, i) => {
    const { p, img } = lineInfo(l);
    return `<article class="item">
      <a class="item-img" href="product.html?id=${p.id}"><img src="img/${img}.jpg" alt="${p.name}"></a>
      <div class="item-body">
        <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <button class="remove" data-remove="${i}" aria-label="Remove ${p.name}">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>
        </button>
        <div class="item-meta">Size: <b>${l.size}</b></div>
        <div class="item-meta">Color: <b>${l.color}</b></div>
        <div class="item-foot">
          <span class="item-price">${peso(p.price * l.qty)}</span>
          <div class="qty">
            <button data-minus="${i}" aria-label="Decrease quantity">−</button>
            <span>${l.qty}</span>
            <button data-plus="${i}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      </div>
    </article>`;
  }).join("");

  const sub = cart.reduce((t, l) => t + lineInfo(l).p.price * l.qty, 0);
  const disc = promo ? Math.round(sub * PROMO_CODES[promo]) : 0;
  const items = cart.reduce((t, l) => t + l.qty, 0);
  const ship = items ? FEE_FIRST_ITEM + FEE_EXTRA_ITEM * (items - 1) : 0;
  $("s-sub").textContent = peso(sub);
  $("s-disc-row").hidden = !promo;
  if (promo){ $("s-code").textContent = promo; $("s-disc").textContent = "−" + peso(disc); }
  $("s-ship").textContent = peso(ship);
  $("ship-note").textContent = `${items} item${items === 1 ? "" : "s"}: ${peso(FEE_FIRST_ITEM)} for the first, ${peso(FEE_EXTRA_ITEM)} for each extra.`;
  $("s-total").textContent = peso(sub - disc + ship);
}

// Quantity + remove
$("cart-list").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  const cart = getCart().filter(l => lineInfo(l));
  if (b.dataset.plus){ const l = cart[b.dataset.plus]; l.qty = Math.min(20, l.qty + 1); }
  if (b.dataset.minus){ const l = cart[b.dataset.minus]; if (l.qty > 1) l.qty--; }
  if (b.dataset.remove){ const [r] = cart.splice(b.dataset.remove, 1); toast(`Removed ${lineInfo(r).p.name}`); }
  saveCart(cart);
  render();
};

// Promo code
$("promo-form").addEventListener("submit", e => {
  e.preventDefault();
  const code = $("promo-in").value.trim().toUpperCase();
  const msg = $("promo-msg");
  if (PROMO_CODES[code]){
    promo = code; msg.className = "promo-msg"; msg.textContent = `${code} applied: ${PROMO_CODES[code] * 100}% off.`;
  } else {
    msg.className = "promo-msg err"; msg.textContent = code ? `"${code}" isn't a valid code.` : "Enter a promo code first.";
  }
  render();
});

// Checkout
function showPayInfo(){
  const pay = document.querySelector('input[name="pay"]:checked').value;
  $("pay-info").textContent = PAYMENT_DETAILS[pay];
}
document.querySelectorAll('input[name="pay"]').forEach(r => r.onchange = showPayInfo);
showPayInfo();

$("to-checkout").onclick = () => {
  $("to-checkout").hidden = true;
  $("checkout-form").hidden = false;
  $("c-name").focus();
};
$("checkout-form").addEventListener("submit", async e => {
  e.preventDefault();
  const name = $("c-name").value.trim(), email = $("c-email").value.trim(), phone = $("c-phone").value.replace(/\s/g, ""), addr = $("c-addr").value.trim();
  const err = $("c-err");
  if (!name) return err.textContent = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return err.textContent = "Enter a valid email, like juan@email.com.";
  if (!/^(09|\+639)\d{9}$/.test(phone)) return err.textContent = "Enter a valid mobile number, like 0917 123 4567.";
  if (addr.length < 10) return err.textContent = "Enter your complete delivery address.";
  err.textContent = "";
  const pay = document.querySelector('input[name="pay"]:checked').value;
  const total = $("s-total").textContent;
  const orderNo = "PT-" + Date.now().toString().slice(-6);
  const lines = getCart().filter(l => lineInfo(l));
  const orders = lines.map(l => ({
    name: lineInfo(l).p.name,
    variant: `${l.color} / Size ${l.size}`,
    units: l.qty,
    price: peso(lineInfo(l).p.price * l.qty)
  }));

  const btn = $("place-order");
  btn.disabled = true; btn.textContent = "Sending your email...";
  let mail = await sendOrderEmail({
    to_name: name, to_email: email, order_id: orderNo, orders,
    subtotal: $("s-sub").textContent,
    discount: promo ? $("s-disc").textContent + " (" + promo + ")" : "None",
    shipping: $("s-ship").textContent,
    order_total: total, payment_method: pay, payment_details: PAYMENT_DETAILS[pay],
    delivery_address: addr, phone: phone,
    order_date: new Date().toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" })
  });
  btn.disabled = false; btn.textContent = "Place Order";

  saveCart([]);
  $("cart-full").hidden = true;
  $("cart-done").hidden = false;
  $("done-text").textContent = `Order ${orderNo} for ${total}. Please send your payment via ${pay}: ${PAYMENT_DETAILS[pay]}. We'll deliver to ${addr} and send updates by email and text to ${phone}.`;
  $("mail-status").textContent = mail.ok
    ? `A confirmation email is on its way to ${email}. Check your spam folder too.`
    : mail.demo
      ? "Email is not set up yet, so nothing was sent. Follow EMAIL-SETUP.md to turn it on."
      : "Your order was placed, but the email could not be sent: " + mail.error;
  scrollTo({ top: 0, behavior: "smooth" });
});

// Sends the confirmation email through EmailJS (keys live in email-config.js)
async function sendOrderEmail(params){
  const c = window.EMAIL_CONFIG || {};
  if (!c.publicKey || c.publicKey.startsWith("PASTE") || !window.emailjs) return { ok: false, demo: true };
  try {
    emailjs.init({ publicKey: c.publicKey });
    await emailjs.send(c.serviceId, c.templateId, params);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err && (err.text || err.message)) || "unknown error" };
  }
}

render();
