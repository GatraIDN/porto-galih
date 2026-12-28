const $ = id => document.getElementById(id);
const put = (id, rows, f) => $(id).innerHTML = rows.map(f).join("");
const small = matchMedia("(max-width:760px)"), calm = matchMedia("(prefers-reduced-motion:reduce)");
const wins = [...document.querySelectorAll(".win")];

/* Jendela */
let z = 10;
const tile = w => `<svg class="tile" aria-hidden="true"><use href="#app-${w.id}"/></svg>`;
$("icons").innerHTML = wins.map(w => `<button data-open="${w.id}">${tile(w)}${w.dataset.t}</button>`).join("");
$("dock").innerHTML = wins.map(w => `<button data-dock="${w.id}" aria-label="${w.dataset.t}" title="${w.dataset.t}">${tile(w)}</button>`).join("");
const top_ = () => wins.filter(w => w.classList.contains("on")).sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
const mark = () => wins.forEach(w => document.querySelector(`[data-dock=${w.id}]`).classList.toggle("run", w.classList.contains("on")));
function clamp(w) {
  if (small.matches) return;
  const maxX = innerWidth - w.offsetWidth - 12, maxY = innerHeight - w.offsetHeight - 80;
  w.style.left = Math.max(12, Math.min(w.offsetLeft, maxX)) + "px";
  w.style.top = Math.max(8, Math.min(w.offsetTop, maxY)) + "px";
}
function open_(id, focus = true) {
  if (!$("notifs").hidden) panel();
  const w = $(id), fresh = !w.classList.contains("on");
  w.classList.add("on"); w.style.zIndex = ++z;
  if (fresh) clamp(w);
  if (focus) w.focus({ preventScroll: true });
  mark();
}
function close_(w) {
  w.classList.remove("on");
  mark();
  (top_() || document.querySelector(`${small.matches ? "[data-open" : "[data-dock"}=${w.id}]`)).focus({ preventScroll: true });
}
for (const w of wins) {
  const body = document.createElement("div"), bar = document.createElement("div");
  body.className = "body"; body.append(...w.childNodes);
  bar.className = "bar";
  bar.innerHTML = `<span>${w.dataset.t}</span><button aria-label="Tutup ${w.dataset.t}">×</button>`;
  w.style.setProperty("--c", w.dataset.c);
  w.tabIndex = -1; w.setAttribute("role", "dialog"); w.setAttribute("aria-label", w.dataset.t);
  w.append(bar, body);
  w.addEventListener("pointerdown", () => { w.style.zIndex = ++z; });
  bar.querySelector("button").onclick = () => close_(w);
  bar.onpointerdown = e => {
    if (small.matches || e.target.closest("button")) return;
    const dx = e.clientX - w.offsetLeft, dy = e.clientY - w.offsetTop;
    bar.setPointerCapture(e.pointerId);
    bar.onpointermove = m => {
      w.style.left = Math.max(80 - w.offsetWidth, Math.min(innerWidth - 80, m.clientX - dx)) + "px";
      w.style.top = Math.max(0, Math.min(innerHeight - 120, m.clientY - dy)) + "px";
    };
    bar.onpointerup = bar.onpointercancel = () => bar.onpointermove = null;
  };
}
document.addEventListener("click", e => {
  const o = e.target.closest("[data-open]"), d = e.target.closest("[data-dock]");
  if (o) open_(o.dataset.open);
  if (d) { const w = $(d.dataset.dock); top_() === w ? close_(w) : open_(w.id); }
});
addEventListener("keydown", e => { if (e.key !== "Escape") return; if (!$("notifs").hidden) { panel(); $("bell").focus(); } else if (top_()) close_(top_()); });
addEventListener("resize", () => { wins.filter(w => w.classList.contains("on")).forEach(clamp); });

/* Isi */
const tick = () => {
  const now = new Date();
  $("clock").textContent = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  $("date").textContent = now.toLocaleDateString("id-ID", small.matches ? { day: "numeric", month: "short" } : { weekday: "short", day: "numeric", month: "short" });
};
tick(); setInterval(tick, 1000);
const net = () => { $("wifi").style.opacity = navigator.onLine ? 1 : .35; $("wifi").setAttribute("aria-label", navigator.onLine ? "Terhubung ke internet" : "Tidak ada internet"); };
net(); addEventListener("online", net); addEventListener("offline", net);
navigator.getBattery?.().then(b => { // persentase asli perangkat, bila peramban mengizinkan
  const show = () => {
    const p = Math.round(b.level * 100);
    $("batI").style.width = p + "%"; $("batT").textContent = p + "%";
    $("bat").classList.toggle("chg", b.charging); $("bat").classList.toggle("low", p <= 20 && !b.charging);
    $("bat").setAttribute("aria-label", `Baterai ${p}%${b.charging ? ", sedang diisi" : ""}`);
  };
  show(); b.onlevelchange = b.onchargingchange = show;
}).catch(() => {});

/* Notifikasi */
let unread = notes.map((_, i) => i), timer;
const note = i => `<button class="note" data-note="${i}"><svg aria-hidden="true"><use href="#app-${notes[i][0]}"/></svg><span><b>${notes[i][1]}</b>${notes[i][2]}</span></button>`;
function panel(ids, open) {
  clearTimeout(timer);
  $("notifs").hidden = !ids;
  $("notifs").innerHTML = !ids ? "" : ids.length ? ids.map(note).join("") : '<p class="note">Tidak ada notifikasi baru.</p>';
  $("bell").setAttribute("aria-expanded", !!open);
  $("bellText").innerHTML = unread.length ? `${unread.length}<span> notifikasi</span>` : "<span>Notifikasi</span>";
  $("bell").setAttribute("aria-label", unread.length ? `${unread.length} notifikasi` : "Notifikasi");
}
$("bell").onclick = () => $("bell").getAttribute("aria-expanded") === "true" ? panel() : panel(unread, true);
$("notifs").onclick = e => {
  const b = e.target.closest("[data-note]"); if (!b) return;
  unread = unread.filter(i => i !== +b.dataset.note); panel(); open_(notes[b.dataset.note][0]);
};
document.addEventListener("pointerdown", e => { if (!$("notifs").hidden && !e.target.closest("#notifs,#bell")) panel(); });
setTimeout(() => { if ($("notifs").hidden && !top_()) { panel([0]); timer = setTimeout(panel, 6000); } }, 1800);
put("tools", tools, ([t, d], i) => `<details name="alat"${i ? "" : " open"}><summary>${t}</summary><p>${d}</p></details>`);
const logo = ([f, t, wordmark]) => `<li><img src="img/logo/${f}" alt="${wordmark ? t : ""}">${wordmark ? "" : t}</li>`;
put("logos", logos, logo); put("market", market, logo);
put("market2", market, ([f, t]) => `<img src="img/logo/${f}" alt="${t}">`);
put("flow", flow, ([t, d], i) => `<details name="alur"${i ? "" : " open"}><summary>${t}</summary><p>${d}</p></details>`);
const press = (box, i) => [...$(box).children].forEach((b, n) => b.setAttribute("aria-pressed", n === i));
const group = (box, f) => $(box).addEventListener("click", e => { const b = e.target.closest("button"); if (b) f([...$(box).children].indexOf(b)); });

/* Foto dan keahlian */
$("foto").onclick = () => $("foto").classList.toggle("alt");
put("skills", skills, ([t]) => `<button>${t}</button>`);
const skill = i => {
  press("skills", i);
  const [, lead, tasks, used] = skills[i];
  $("skill").innerHTML = `<p class="big">${lead}</p><ul class="tasks">${tasks.map(t => `<li>${t}</li>`).join("")}</ul><ul class="logos">${used.map(logo).join("")}</ul>`;
};
group("skills", skill); skill(0);

/* Profil kontak */
put("hl", ["ballop", "agensi", "bukti"], id => `<button data-open="${id}"><svg aria-hidden="true"><use href="#app-${id}"/></svg>${$(id).dataset.t}</button>`);
document.querySelectorAll("[data-copy]").forEach(b => {
  const label = b.textContent;
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Tersalin"; } catch { b.textContent = "Gagal menyalin"; }
    setTimeout(() => b.textContent = label, 1800);
  };
});

/* Brand: jendela Pengalaman dan Agensi */
const pic = b => `<img src="img/brand/${b[0]}" alt="${b[1]}">`;
put("brands", brands, b => `<button>${pic(b)}</button>`);
function brand(i) {
  press("brands", i);
  const [src, name, role, text, tasks, nums = []] = brands[i], img = $("brandImg");
  img.src = `img/brand/${src}`; img.alt = `Logo ${name}`;
  if (!calm.matches) img.animate([{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: "cubic-bezier(.2,1.3,.4,1)" });
  $("brandName").textContent = name; $("brandRole").textContent = roles[role]; $("brandText").textContent = text;
  put("brandTasks", tasks, t => `<li>${t}</li>`);
  put("brandNums", nums, ([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`);
}
group("brands", brand); brand(0);

const agency = brands.filter(b => b[2] < 2), agencyRoles = roles.slice(0, 2); // Ballop di luar agensi
put("filter", ["Semua", ...agencyRoles], r => `<button>${r}</button>`);
put("wallb", agency, b => `<button data-brand="${brands.indexOf(b)}">${pic(b)}<span>${roles[b[2]]}</span></button>`);
const filter = i => { press("filter", i); [...$("wallb").children].forEach((c, n) => c.classList.toggle("dim", i > 0 && agency[n][2] !== i - 1)); };
group("filter", filter); filter(0);
$("wallb").onclick = e => { const b = e.target.closest("[data-brand]"); if (b) { brand(+b.dataset.brand); open_("ballop"); } };
put("duty", agencyRoles, r => `<button>${r}</button>`);
const duty = i => { press("duty", i); put("steps", duties[i], ([t, d]) => `<li><b>${t}</b>${d}</li>`); };
group("duty", duty); duty(0);
$("run").innerHTML = [...brands, ...brands].map((b, i) => `<img src="img/brand/${b[0]}" alt="${i < brands.length ? b[1] : ""}">`).join("");

/* Simulasi iklan: hasil tiap iklan melandai saat belanjanya naik */
let demand = [[24, 3], [34, 6], [18, 3.5]];
put("ads", ads, ([n, k], i) => `<label class="sl" for="ad${i}" style="--k:${k}"><span>${n}</span><output id="adO${i}"></output><input id="ad${i}" type="range" min="0" max="100" value="${[60, 20, 20][i]}"></label><div class="meter" style="--k:${k}"><i id="adB${i}"></i></div>`);
const sale = (i, s) => demand[i][0] * (1 - Math.exp(-s / demand[i][1]));
const jt = n => "Rp " + n.toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt";
function sim() {
  const T = +$("total").value, w = ads.map((_, i) => +$("ad" + i).value), sum = w[0] + w[1] + w[2];
  const spend = w.map(v => sum ? T * v / sum : 0), out = spend.map((s, i) => sale(i, s));
  const total = out[0] + out[1] + out[2];
  let best = 0;
  for (let a = 0; a <= 50; a++) for (let b = 0; a + b <= 50; b++)
    best = Math.max(best, sale(0, T * a / 50) + sale(1, T * b / 50) + sale(2, T * (50 - a - b) / 50));
  const score = Math.min(100, Math.round(total / best * 100));
  $("totalO").textContent = jt(T);
  out.forEach((v, i) => { $("adO" + i).textContent = `${jt(spend[i])} menjadi ${jt(v)}`; $("adB" + i).style.transform = `scaleX(${v / demand[i][0]})`; });
  $("rev").textContent = jt(total);
  $("roas").textContent = (sum ? total / T : 0).toLocaleString("id-ID", { maximumFractionDigits: 2 });
  $("score").textContent = score + "%";
  const gain = spend.map((s, i) => demand[i][0] / demand[i][1] * Math.exp(-s / demand[i][1]));
  const hi = gain.indexOf(Math.max(...gain)), lo = gain.map((g, i) => spend[i] > .05 ? g : 1e9), low = lo.indexOf(Math.min(...lo));
  $("tip").textContent = !sum ? "Anggaran belum dibagi. Geser salah satu iklan." : score >= 99 ? "Tepat. Pembagian ini sudah mendekati hasil terbaik." : `Coba pindahkan sebagian anggaran dari ${ads[low][0].toLowerCase()} ke ${ads[hi][0].toLowerCase()}.`;
}
$("iklan").addEventListener("input", sim);
$("shuffle").onclick = () => { demand = demand.map(() => [12 + Math.random() * 28, 2 + Math.random() * 5]); sim(); };
sim();

/* Brand */
put("proofs", proofs, ([t]) => `<button>${t}</button>`);
const proof = i => {
  press("proofs", i);
  $("shot").href = $("shotImg").src = `img/bukti-${i + 1}.webp`;
  $("shotImg").alt = `Dasbor penjualan. ${proofs[i][1]}`;
  put("facts", proofs[i][2], ([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`);
};
group("proofs", proof); proof(0);

/* Rutinitas */
put("day", day, ([t, d]) => `<label><input type="checkbox"><span><b>${t}</b>${d}</span></label>`);
function dayLeft() {
  const n = $("day").querySelectorAll("input:not(:checked)").length;
  $("left").textContent = n ? `Tersisa ${n} tugas hari ini.` : "Semua pekerjaan hari ini selesai.";
  return n;
}
$("day").onchange = dayLeft;
dayLeft();

/* Chat */
const say = (html, me) => { const p = document.createElement("p"); if (me) p.className = "me"; p.innerHTML = html; $("log").append(p); $("log").scrollTop = 1e6; };
put("ask", chats, ([q]) => `<button>${q}</button>`);
say("Halo, saya Galih. Apa yang ingin Anda ketahui?");
group("ask", i => {
  const [q, a, app] = chats[i];
  say(q, true);
  setTimeout(() => { say(a + (app ? ` <button class="btn alt" data-open="${app}" style="background:#fff;margin-top:8px">Buka ${$(app).dataset.t}</button>` : "")); }, calm.matches ? 0 : 450);
});
