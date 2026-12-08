// About Us page
const $ = s => document.getElementById(s);

// Team members — edit names here
const TEAM = ["Lara", "Princess", "Caila", "Ri", "Jeniemay", "Adrian", "Jay Ian", "Kharl"];
const initials = n => n.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
if ($("team")) $("team").innerHTML = TEAM.map(n => `<li class="member"><span class="avatar" aria-hidden="true">${initials(n)}</span><b>${n}</b></li>`).join("");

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
