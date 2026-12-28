// Ikon aplikasi, digambar khusus untuk web ini. Kanvas 100 x 100.
const grads = { // nama: [atas, bawah]
  pink: ["#ffb3de", "#e8409f"], violet: ["#c3b0ff", "#6a42e8"], blue: ["#6fb4ff", "#1538e0"], lime: ["#efff7c", "#8fc31a"],
  night: ["#5a5364", "#15111a"], sky: ["#a9e4ff", "#1c86e6"], paper: ["#ffffff", "#d3d9e4"], sun: ["#ffe27a", "#ff9a1f"],
  red: ["#ff8a63", "#e52f14"], steel: ["#f3f5f9", "#98a2b5"], dark: ["#474050", "#120e16"], green: ["#7df0a8", "#12a35b"], wood: ["#e6ae74", "#a5622c"], skin: ["#ffd9b8", "#e8a273"],
};
const g = n => `url(#i-${n})`;
const shade = (cx, cy, rx, ry = 5) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#i-shadow)"/>`;
const drawn = {
  tentang: ["pink", `${shade(50, 87, 32)}
    <path d="M39 0h8l5 25h-7zM61 0h-8l-5 25h7z" fill="${g("blue")}"/><rect x="43" y="19" width="14" height="10" rx="3" fill="${g("steel")}"/>
    <rect x="23" y="26" width="54" height="60" rx="9" fill="${g("paper")}"/><rect x="42" y="30" width="16" height="4" rx="2" fill="#7b8498"/>
    <rect x="31" y="38" width="38" height="29" rx="5" fill="${g("sky")}"/><path d="M36 67c0-9 6-13 14-13s14 4 14 13z" fill="${g("dark")}"/><circle cx="50" cy="48.5" r="7" fill="${g("skin")}"/><path d="M42.5 48c-1-7 3-10 8-10s8 3 7 9c-3-1-4-3-5-4-2 2-6 3-10 5z" fill="#1b161d"/>
    <rect x="31" y="72" width="38" height="4" rx="2" fill="#4a5164"/><rect x="38" y="79" width="24" height="3" rx="1.5" fill="#a6aebd"/>`],
  keahlian: ["violet", `${shade(52, 86, 32)}
    <g transform="rotate(-34 50 82)"><rect x="37" y="18" width="26" height="68" rx="6" fill="${g("sky")}"/></g>
    <g transform="rotate(-11 50 82)"><rect x="37" y="16" width="26" height="70" rx="6" fill="#2b155f" opacity=".25"/><rect x="37" y="15" width="26" height="70" rx="6" fill="${g("lime")}"/></g>
    <g transform="rotate(12 50 82)"><rect x="35" y="16" width="26" height="70" rx="6" fill="#2b155f" opacity=".25"/><rect x="37" y="15" width="26" height="70" rx="6" fill="${g("sun")}"/></g>
    <g transform="rotate(35 50 82)"><rect x="35" y="19" width="26" height="68" rx="6" fill="#2b155f" opacity=".25"/><rect x="37" y="18" width="26" height="68" rx="6" fill="${g("red")}"/><path d="M41 23h18" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" stroke-linecap="round"/></g>
    <circle cx="50" cy="78" r="6" fill="${g("steel")}"/><circle cx="50" cy="78" r="2.5" fill="#5d667a"/>`],
  ballop: ["blue", `${shade(50, 82, 42)}
    <path d="M10 66c0 9 3 13 10 13h61c8 0 11-4 10-11z" fill="${g("lime")}"/>
    <path d="M12 67c-3-13-2-25 1-34 1-3 4-4 6-2 5 5 13 5 18 0 2-2 5-2 7 0 7 9 14 16 25 20 12 3 21 6 21 16z" fill="${g("paper")}"/>
    <path d="M12 67c-2-9-2-17-1-24 13 2 17 14 13 24zM68 51c13 3 22 6 22 16H69c-5-5-5-11-1-16z" fill="${g("pink")}"/>
    <path d="M31 63c9 0 17-4 22-15l7 4c-6 10-15 15-29 15z" fill="#1538e0"/>
    <path d="m44 40 8-5M50 45l8-5M57 49l7-5" stroke="#1b161d" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M10 66h81" stroke="#fff" stroke-width="2.5"/><path d="M22 79v-5M34 79v-5M46 79v-5M58 79v-5M70 79v-5" stroke="#6d9512" stroke-width="2"/>`],
  iklan: ["lime", `${shade(50, 85, 38)}
    <rect x="17" y="54" width="18" height="30" rx="5" fill="${g("sky")}"/><rect x="41" y="39" width="18" height="45" rx="5" fill="${g("violet")}"/><rect x="65" y="24" width="18" height="60" rx="5" fill="${g("red")}"/>
    <path d="M20 59v17M44 44v28M68 29v40" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="31" cy="30" r="17" fill="#4d6b06" opacity=".25"/><circle cx="31" cy="28" r="17" fill="${g("sun")}"/><circle cx="31" cy="28" r="12.5" fill="none" stroke="#c96a00" stroke-opacity=".55" stroke-width="2"/><path d="m24 33 5-6 4 3 6-8M34 21.5h5.5V27" fill="none" stroke="#8a4300" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`],
  agensi: ["sun", `${shade(50, 88, 38)}
    <path d="M50 8 68 18v21L50 49 32 39V18z" fill="${g("paper")}"/><path d="M30 43 48 53v21L30 84 12 74V53z" fill="${g("red")}"/><path d="M70 43 88 53v21L70 84 52 74V53z" fill="${g("blue")}"/>
    <path d="M50 8 68 18 50 28 32 18zM30 43 48 53 30 63 12 53zM70 43 88 53 70 63 52 53z" fill="#fff" opacity=".35"/><path d="M50 28v21M30 63v21M70 63v21" stroke="#120e16" stroke-opacity=".18" stroke-width="2"/>`],
  bukti: ["night", `${shade(50, 86, 36)}
    <rect x="14" y="18" width="66" height="62" rx="8" fill="${g("paper")}"/><path d="M14 32v-6c0-5 3-8 8-8h50c5 0 8 3 8 8v6z" fill="${g("red")}"/><circle cx="23" cy="25" r="2.5" fill="#fff"/><circle cx="31" cy="25" r="2.5" fill="#fff" opacity=".7"/>
    <path d="M22 70V60l12-8 11 6 13-16 14-3v31z" fill="${g("sky")}" opacity=".55"/><path d="m22 60 12-8 11 6 13-16 14-3" fill="none" stroke="#1538e0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="74" cy="72" r="17" fill="#120e16" opacity=".25"/><circle cx="74" cy="70" r="17" fill="${g("green")}"/><path d="m66 70 6 6 11-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`],
  alat: ["sky", `${shade(50, 82, 42)}
    <rect x="18" y="20" width="64" height="48" rx="6" fill="${g("dark")}"/><rect x="22" y="24" width="56" height="39" rx="3" fill="${g("violet")}"/>
    <rect x="27" y="29" width="33" height="28" rx="3.5" fill="${g("paper")}"/><rect x="27" y="29" width="33" height="7" rx="3.5" fill="#1b161d"/><path d="m37 42-5 5 5 5M44 42l5 5-5 5" fill="none" stroke="#6a42e8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="54" y="42" width="19" height="17" rx="3.5" fill="${g("sun")}"/><path d="M59 55v-4M63.5 55v-8M68 55v-6" stroke="#8a4300" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M9 68h82l-3 8c-1 3-3 4-6 4H18c-3 0-5-1-6-4z" fill="${g("steel")}"/><path d="M41 68h18c0 3-2 4-4 4H45c-2 0-4-1-4-4z" fill="#8791a5"/>`],
  rutin: ["green", `${shade(50, 88, 33)}
    <rect x="21" y="17" width="58" height="70" rx="9" fill="${g("wood")}"/><rect x="26" y="24" width="48" height="58" rx="4" fill="${g("paper")}"/>
    <path d="M37 25v-6c0-3 2-4 5-4h2c0-8 12-8 12 0h2c3 0 5 1 5 4v6c0 2-1 3-3 3H40c-2 0-3-1-3-3z" fill="${g("steel")}"/><circle cx="50" cy="16" r="2.5" fill="#5d667a"/>
    <circle cx="36" cy="40" r="5.5" fill="${g("green")}"/><circle cx="36" cy="55" r="5.5" fill="${g("green")}"/><circle cx="36" cy="70" r="4.5" fill="none" stroke="#a6aebd" stroke-width="2"/>
    <path d="m33.5 40 2 2 3-4M33.5 55l2 2 3-4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M47 40h20M47 55h15M47 70h18" stroke="#7b8498" stroke-width="4" stroke-linecap="round"/>`],
  wa: ["wa", `<path d="M50 9a41 41 0 0 0-35 62L9 91l21-6A41 41 0 1 0 50 9z" fill="#fff"/><path d="M50 17a33 33 0 0 0-28 50l2 3-3 11 11-3 3 2a33 33 0 1 0 15-63z" fill="#22c15e"/>
    <path d="M38 31c-2-1-4 0-5 1-3 3-4 7-2 12 5 12 13 20 25 24 5 2 10 0 12-4 1-2 1-4 0-5l-9-5c-1-1-2 0-3 1l-3 4c-7-3-11-7-14-13l3-4c1-1 1-2 0-3z" fill="#fff"/>`],
  ig: ["ig", `<rect x="14" y="14" width="72" height="72" rx="22" fill="none" stroke="#fff" stroke-width="8"/><circle cx="50" cy="50" r="17" fill="none" stroke="#fff" stroke-width="8"/><circle cx="70" cy="30" r="5" fill="#fff"/>`],
  gmail: ["paper", `<path d="M8 32v42c0 4 3 7 7 7h11V45z" fill="#4285f4"/><path d="M92 32v42c0 4-3 7-7 7H74V45z" fill="#34a853"/><path d="M26 27v20l24 18 24-18V27L50 45z" fill="#ea4335"/><path d="M8 32v3l18 13V27l-3-2c-6-5-15-1-15 7z" fill="#c5221f"/><path d="M92 32v3L74 48V27l3-2c6-5 15-1 15 7z" fill="#fbbc04"/>`],
  chat: ["sun", `${shade(48, 86, 34)}
    <path d="M27 17h36c9 0 15 6 15 14v12c0 8-6 14-15 14H39L26 68c-1 1-3 0-3-1V56c-6-2-10-7-10-13V31c0-8 6-14 14-14z" fill="${g("blue")}"/>
    <path d="M27 21h36c5 0 9 3 10 7H17c1-4 5-7 10-7z" fill="#fff" opacity=".28"/><circle cx="31" cy="37" r="4" fill="#fff"/><circle cx="45.5" cy="37" r="4" fill="#fff"/><circle cx="60" cy="37" r="4" fill="#fff"/>
    <path d="M51 48h25c8 0 13 5 13 11v8c0 5-3 9-8 10v8c0 2-2 2-3 1l-10-8H51c-8 0-13-5-13-11v-8c0-6 5-11 13-11z" fill="#7a3a00" opacity=".22"/>
    <path d="M51 46h25c8 0 13 5 13 11v8c0 5-3 9-8 10v8c0 2-2 2-3 1l-10-8H51c-8 0-13-5-13-11v-8c0-6 5-11 13-11z" fill="${g("paper")}"/><path d="M49 57h29M49 66h18" stroke="#ff9a1f" stroke-width="4.5" stroke-linecap="round"/>`],
};
document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  ${Object.entries(grads).map(([n, [a, b]]) => `<linearGradient id="i-${n}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join("")}
  <linearGradient id="i-wa" x2="0" y2="1"><stop stop-color="#5df07f"/><stop offset="1" stop-color="#12b34f"/></linearGradient>
  <linearGradient id="i-ig" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#ffc64f"/><stop offset=".35" stop-color="#f5533d"/><stop offset=".65" stop-color="#d32e88"/><stop offset="1" stop-color="#6a45d8"/></linearGradient>
  <radialGradient id="i-shadow"><stop stop-color="#120e16" stop-opacity=".5"/><stop offset="1" stop-color="#120e16" stop-opacity="0"/></radialGradient>
  <linearGradient id="i-gloss" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="i-rim" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".85"/><stop offset=".4" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#120e16" stop-opacity=".3"/></linearGradient>
  <path id="i-shape" d="M50 0C88 0 100 12 100 50S88 100 50 100 0 88 0 50 12 0 50 0z"/><clipPath id="i-clip"><use href="#i-shape"/></clipPath>
  ${Object.entries(drawn).map(([n, [bg, art]]) => `<symbol id="app-${n}" viewBox="0 0 100 100"><g clip-path="url(#i-clip)"><use href="#i-shape" fill="${g(bg)}"/><path d="M0 0h100v38C70 50 30 50 0 38z" fill="url(#i-gloss)"/><g transform="translate(9 9) scale(.82)">${art}</g><use href="#i-shape" fill="none" stroke="url(#i-rim)" stroke-width="3"/></g></symbol>`).join("")}
</defs></svg>`);
