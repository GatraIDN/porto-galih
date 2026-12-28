const $ = id => document.getElementById(id);
const put = (id, rows, f) => $(id).innerHTML = rows.map(f).join("");
const small = matchMedia("(max-width:760px)"), calm = matchMedia("(prefers-reduced-motion:reduce)");
const wins = [...document.querySelectorAll(".win")];
const art = { // a = bentuk utama, b = aksen
  tentang: '<circle class="b" cx="12" cy="7.5" r="5.5"/><path class="a" d="M1.5 23a10.5 9 0 0 1 21 0z"/>',
  keahlian: '<path class="a" d="M1 1h10v10H1z"/><circle class="b" cx="18" cy="6" r="5"/><path class="b" d="M6 13l5.5 10H.5z"/><path class="a" d="M13 13h10a10 10 0 0 1-10 10z"/>',
  ballop: '<path class="a" d="M1 7c4 2 7 1 8-3l4 1c1 5 4 7 8 8 2 .5 2 2 2 4H1z"/><path class="b" d="M1 18h22v2a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z"/>',
  iklan: '<path class="a" d="M1 14h6v9H1zM17 1h6v22h-6z"/><path class="b" d="M9 8h6v15H9z"/>',
  video: '<rect class="a" x="1" y="3" width="22" height="18" rx="5"/><path class="b" d="m9 7.5 8 4.5-8 4.5z"/>',
  alat: '<path class="a" d="M1 1h13v13H1z"/><circle class="b" cx="15.5" cy="15.5" r="7.5"/>',
  rutin: '<circle class="a" cx="12" cy="12" r="11"/><path class="l" d="m6.5 12.5 4 4 7-8.5"/>',
  chat: '<path class="a" d="M1 2h17v12H8l-4 4v-4H1z"/><path class="b" d="M10 9h13v11h-3v3l-4-3h-6z"/>',
};

/* Jendela */
let z = 10;
const tile = w => `<span class="tile" style="--c:${w.dataset.c}" data-k="${w.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${art[w.id]}</svg></span>`;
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
  const w = $(id), fresh = !w.classList.contains("on");
  w.classList.add("on"); w.style.zIndex = ++z;
  if (fresh) { clamp(w); if (id === "ballop") count(); }
  if (focus) w.focus({ preventScroll: true });
  mark();
}
function close_(w) {
  w.classList.remove("on");
  if (w.id === "video") pick(cur);
  mark();
  (top_() || document.querySelector(`[data-dock=${w.id}]`)).focus({ preventScroll: true });
}
for (const w of wins) {
  const body = document.createElement("div"), bar = document.createElement("div");
  body.className = "body"; body.append(...w.childNodes);
  bar.className = "bar" + (["ballop", "video"].includes(w.id) ? "" : " dark");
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
addEventListener("keydown", e => { if (e.key === "Escape" && top_()) close_(top_()); });
addEventListener("resize", () => { wins.filter(w => w.classList.contains("on")).forEach(clamp); wake(); });

/* Bentuk di latar mengikuti kursor */
const shapes = [...document.querySelectorAll(".sh")];
addEventListener("pointermove", e => {
  if (calm.matches || e.pointerType !== "mouse") return;
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  shapes.forEach(s => s.style.transform = `translate(${x * s.dataset.z}px,${y * s.dataset.z}px) rotate(${x * s.dataset.z / 3}deg)`);
});

/* Isi */
const tick = () => $("clock").textContent = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
tick(); setInterval(tick, 10000);
put("chan", channels, ([f, t, d]) => `<div><img src="img/logo/${f}.png" alt="Logo ${t}"><p>${d}</p></div>`);
put("tools", tools, ([t, d], i) => `<details name="alat"${i ? "" : " open"}><summary>${t}</summary><p>${d}</p></details>`);
const logo = ([f, t, wordmark]) => `<li><img src="img/logo/${f}" alt="${wordmark ? t : ""}">${wordmark ? "" : t}</li>`;
put("logos", logos, logo); put("market", market, logo);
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

/* BALLOP */
put("colors", shoes, ([, n, k]) => `<button style="--k:${k}" aria-label="Warna ${n}"></button>`);
put("jobs", jobs, ([t]) => `<button>${t}</button>`);
const color = i => { press("colors", i); $("shoe").src = `img/${shoes[i][0]}.jpg`; $("shoe").alt = `Sepatu padel BALLOP warna ${shoes[i][1]}`; };
const job = i => { press("jobs", i); $("job").textContent = jobs[i][1]; };
group("colors", color); group("jobs", job); color(0); job(0);
const fig = $("shoe").parentElement;
fig.onpointermove = e => {
  if (calm.matches) return;
  const r = fig.getBoundingClientRect();
  $("shoe").style.transform = `rotateY(${((e.clientX - r.left) / r.width - .5) * 22}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 16}deg)`;
};
fig.onpointerleave = () => $("shoe").style.transform = "";
function count() {
  if (calm.matches) return;
  const t0 = performance.now(), els = document.querySelectorAll("[data-n]");
  (function f(t) {
    const p = Math.min(1, Math.max(0, (t - t0) / 800));
    els.forEach(e => e.textContent = Math.round(e.dataset.n * (1 - (1 - p) ** 3)));
    if (p < 1) requestAnimationFrame(f);
  })(t0);
}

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

/* Video */
let cur = 0;
const title = v => v[0].replace(/, (TikTok|Instagram)$/, "");
put("list", videos, v => `<button><span>${title(v)}</span><b>${v[1].toLocaleString("id-ID")} rb</b></button>`);
function pick(i) {
  cur = i; press("list", i);
  const v = videos[i], tri = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2v20l18-10z"/></svg>', isTT = v[2].includes("tiktok");
  $("screen").innerHTML = (isTT ? `<button class="play" id="play" aria-label="Putar video">${tri}</button>` : `<a class="play" href="${v[2]}" target="_blank" rel="noopener" aria-label="Buka di Instagram">${tri}</a>`)
    + `<strong>${v[1].toLocaleString("id-ID")} rb</strong><p>${title(v)}. ${isTT ? "Putar di sini." : "Buka di Instagram."}</p>`;
  if (isTT) $("play").onclick = () => $("screen").innerHTML = `<iframe src="https://www.tiktok.com/player/v1/${v[2].split("/").pop()}?autoplay=1&rel=0" title="${title(v)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`;
}
group("list", pick); pick(0);

/* Rutinitas */
put("day", day, ([t, d]) => `<label><input type="checkbox"><span><b>${t}</b>${d}</span></label>`);
function dayLeft() {
  const n = $("day").querySelectorAll("input:not(:checked)").length;
  $("left").textContent = n ? `Tersisa ${n} tugas hari ini.` : "Semua selesai. Saatnya bermain padel.";
  return n;
}
$("day").onchange = () => { if (!dayLeft()) kick(18, -24); };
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

/* Bola: bisa dilempar, memantul di tepi layar dan di atas jendela */
const ball = $("ball"), R = 60;
let bx = innerWidth * (small.matches ? .7 : .9) - R, by = innerHeight * .5, vx = 0, vy = 0, spin = 0, run = 0, held = false;
const draw = () => ball.style.transform = `translate(${bx}px,${by}px) rotate(${spin}deg)`;
function step() {
  if (held) { run = 0; return; }
  const oldY = by, floor = innerHeight - 76 - R;
  vy += .7; vx *= .995; bx += vx; by += vy; spin += vx * 2;
  if (bx < 0 || bx > innerWidth - R) { bx = Math.max(0, Math.min(bx, innerWidth - R)); vx *= -.8; }
  if (by < 0) { by = 0; vy *= -.7; }
  let land = floor;
  if (!small.matches && vy > 0) for (const w of wins) {
    if (!w.classList.contains("on")) continue;
    const l = w.offsetLeft, t = w.offsetTop - R;
    if (bx + R / 2 > l && bx + R / 2 < l + w.offsetWidth && oldY <= t + 1 && by >= t) land = Math.min(land, t);
  }
  if (by >= land) { by = land; vy = Math.abs(vy) < 2 ? 0 : -vy * .76; vx *= .97; }
  draw();
  if (Math.abs(vx) < .1 && vy === 0 && by >= land - 1) { run = 0; return; }
  run = requestAnimationFrame(step);
}
function wake() {
  if (calm.matches) { bx = Math.min(bx, innerWidth - R); by = innerHeight - 76 - R; draw(); return; }
  if (!run) run = requestAnimationFrame(step);
}
function kick(x, y) { vx = x; vy = y; wake(); }
let trail = [];
ball.onpointerdown = e => { held = true; trail = [[e.clientX, e.clientY, e.timeStamp]]; ball.setPointerCapture(e.pointerId); };
ball.onpointermove = e => { if (!held) return; bx = e.clientX - R / 2; by = e.clientY - R / 2; draw(); trail = [...trail, [e.clientX, e.clientY, e.timeStamp]].slice(-5); };
ball.onpointerup = ball.onpointercancel = e => {
  if (!held) return;
  held = false;
  const a = trail[0], dt = Math.max(16, e.timeStamp - a[2]) / 16, cap = v => Math.max(-38, Math.min(38, v));
  const mx = (e.clientX - a[0]) / dt, my = (e.clientY - a[1]) / dt;
  Math.hypot(mx, my) < 1 ? kick((Math.random() - .5) * 20, -20) : kick(cap(mx), cap(my));
};
ball.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); kick((Math.random() - .5) * 20, -20); } };

draw(); kick(3, 0);
