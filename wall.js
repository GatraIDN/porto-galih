// Wallpaper bergerak: pita cahaya dan butiran, digambar di kanvas.
{
  const c = document.getElementById("wall"), x = c.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  const bands = [ // tinggi, ayunan, panjang gelombang, laju, warna atas, warna bawah
    [.30, .10, 1.1, .16, "#6fc3e055", "#2b6aa000"], [.44, .12, .9, -.12, "#3f8fd077", "#1c4c8600"],
    [.58, .10, 1.3, .20, "#9fd8e066", "#2f79a800"], [.70, .09, 1, -.17, "#f5c9a59e", "#c77f7a00"], [.84, .07, 1.5, .24, "#ffe0bd8c", "#e0977a00"],
  ];
  const dots = Array.from({ length: 46 }, () => [Math.random(), Math.random(), .6 + Math.random() * 2, .3 + Math.random()]);
  let W, H, last = 0, mx = 0, my = 0, tx = 0, ty = 0, sky;
  const wave = (b, u, t) => (b[0] + b[1] * (Math.sin(u * 5 * b[2] + t * b[3] * 2 + b[0] * 9) * .6 + Math.sin(u * 8.5 * b[2] - t * b[3] * 1.4 + b[0] * 4) * .4)) * H;
  function size() {
    const k = Math.min(1, 1100 / innerWidth);
    W = c.width = Math.round(innerWidth * k); H = c.height = Math.round(innerHeight * k);
    sky = x.createLinearGradient(0, 0, W * .35, H);
    sky.addColorStop(0, "#143a68"); sky.addColorStop(.5, "#2f709f"); sky.addColorStop(1, "#7fa9bb");
    paint(last / 1000);
  }
  function paint(t) {
    x.fillStyle = sky; x.fillRect(0, 0, W, H);
    mx += (tx - mx) * .06; my += (ty - my) * .06;
    bands.forEach((b, i) => {
      const g = x.createLinearGradient(0, (b[0] - b[1]) * H, 0, (b[0] + .42) * H);
      g.addColorStop(0, b[4]); g.addColorStop(1, b[5]);
      const off = my * (i + 1) * 7;
      const line = () => { for (let p = 0; p <= W + 14; p += 14) x.lineTo(p, wave(b, p / W + mx * .03 * (i + 1), t) + off); };
      x.beginPath(); x.moveTo(-9, H + 9); line(); x.lineTo(W + 14, H + 9); x.fillStyle = g; x.fill();
      x.beginPath(); line(); x.strokeStyle = "#ffffff4d"; x.lineWidth = 1.5; x.stroke();
    });
    for (const [px, py, r, s] of dots) {
      const y = ((py - t * .012 * s) % 1 + 1) % 1;
      x.globalAlpha = (.35 + .35 * Math.sin(t * s + px * 20)) * Math.min(1, y * 5);
      x.beginPath(); x.arc((px + Math.sin(t * .2 * s + py * 9) * .015) * W, y * H, r, 0, 7); x.fillStyle = "#fff"; x.fill();
    }
    x.globalAlpha = 1;
  }
  function loop(ms) { // 24 gambar per detik, 8 saat ada jendela terbuka agar tetap ringan
    if (still.matches) return;
    requestAnimationFrame(loop);
    if (ms - last < (document.querySelector(".win.on") ? 125 : 41)) return;
    last = ms; paint(ms / 1000);
  }
  addEventListener("pointermove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });
  addEventListener("resize", size);
  size(); requestAnimationFrame(loop);
}
