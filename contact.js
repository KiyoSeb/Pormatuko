// Contact Us page
const $ = s => document.getElementById(s);

// ----- PUT YOUR REAL DETAILS HERE -----
const CONTACT = {
  facebookName: "Pormatuko",                       // name shown on the card
  facebookUrl:  "https://www.facebook.com/zuck",                                // e.g. "https://www.facebook.com/yourpage"
  email:        "pormatika@gmail.com",           // your email address
  whatsapp:     "+63 912 3456 789",                // your WhatsApp number, with +63
  store:        "Don Fabian, Commonwealth, Quezon City",   // your physical store
  mapUrl:       "https://maps.app.goo.gl/6PgdKRVje88i5sYr5"  // Google Maps link to the store
};

const icons = {
  fb: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5H16.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z"/></svg>',
  mail: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  pin: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  wa: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2L9 9.5z" fill="currentColor" stroke="none"/></svg>'
};
const waDigits = CONTACT.whatsapp.replace(/\D/g, "");
const waReady = /^63\d{10}$/.test(waDigits);

$("channels").innerHTML = `
  <div class="channel">
    <span class="ch-icon">${icons.fb}</span>
    <div class="ch-text"><b>Facebook</b><span>${CONTACT.facebookName}</span></div>
    <div class="ch-actions">${CONTACT.facebookUrl
      ? `<a class="ch-btn dark" href="${CONTACT.facebookUrl}" target="_blank" rel="noopener">Visit page</a>`
      : `<button class="ch-btn dark" data-toast="Add your Facebook link in contact.js">Visit page</button>`}</div>
  </div>
  <div class="channel">
    <span class="ch-icon">${icons.mail}</span>
    <div class="ch-text"><b>Email</b><span>${CONTACT.email}</span></div>
    <div class="ch-actions">
      <button class="ch-btn" data-copy="${CONTACT.email}">Copy</button>
      <a class="ch-btn dark" href="mailto:${CONTACT.email}">Send email</a>
    </div>
  </div>
  <div class="channel">
    <span class="ch-icon">${icons.wa}</span>
    <div class="ch-text"><b>WhatsApp</b><span>${CONTACT.whatsapp}</span></div>
    <div class="ch-actions">
      <button class="ch-btn" data-copy="${CONTACT.whatsapp}">Copy</button>
      ${waReady
        ? `<a class="ch-btn dark" href="https://wa.me/${waDigits}" target="_blank" rel="noopener">Chat</a>`
        : `<button class="ch-btn dark" data-toast="Add your WhatsApp number in contact.js">Chat</button>`}
    </div>
  </div>
  <div class="channel">
    <span class="ch-icon">${icons.pin}</span>
    <div class="ch-text"><b>Visit our store</b><span>${CONTACT.store}</span></div>
    <div class="ch-actions">
      <a class="ch-btn dark" href="${CONTACT.mapUrl}" target="_blank" rel="noopener">Open map</a>
    </div>
  </div>`;

// Copy buttons
$("channels").addEventListener("click", async e => {
  const b = e.target.closest("[data-copy]"); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); toast("Copied " + b.dataset.copy); }
  catch { toast("Press and hold the text to copy it"); }
});

// Message form (demo: nothing is sent yet)
$("c-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("m-name").value.trim(), email = $("m-email").value.trim(), msg = $("m-msg").value.trim();
  $("m-ok").textContent = "";
  if (!name) return $("m-err").textContent = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return $("m-err").textContent = "Enter a valid email, like juan@email.com.";
  if (msg.length < 5) return $("m-err").textContent = "Write a short message first.";
  $("m-err").textContent = "";
  $("m-ok").textContent = `Salamat, ${name.split(" ")[0]}! We got your message. (Demo only: nothing is sent yet.)`;
  e.target.reset();
});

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
