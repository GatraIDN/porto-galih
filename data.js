// Semua isi yang sering berubah ada di sini.
const jobs = [
  ["Iklan berbayar", "Merencanakan dan mengoptimalkan Shopee Ads, TikTok GMV Max, dan Meta Ads."],
  ["Budget", "Mengatur saldo dan belanja iklan setiap hari."],
  ["Promo", "Menyusun voucher, flash sale, dan promo LIVE."],
  ["Halaman produk", "Memperbaiki listing, traffic, dan conversion rate toko."],
  ["Brief konten", "Menentukan kebutuhan konten dari hasil campaign."],
  ["Laporan", "Merangkum penjualan, biaya iklan, dan langkah berikutnya."],
];
const tt = "https://www.tiktok.com/@galihry.id/video/";
const videos = [ // judul, views (ribu), link
  ["Motion graphic yang semuanya dibuat pakai Claude, TikTok", 421.3, tt + "7696009626147376402"],
  ["Voice over clone gratis tanpa ElevenLabs, TikTok", 387.2, tt + "7697100224610716929"],
  ["Text to speech gratis di Google AI Studio, TikTok", 291.3, tt + "7696094994033167623"],
  ["Voice over gratis tanpa ElevenLabs, Instagram", 275, "https://www.instagram.com/reel/DeikGXGx3AR/"],
  ["Tutorial motion graphic dengan Remotion, TikTok", 262.7, tt + "7696369920761793798"],
];
const channels = [
  ["galihry", "Galihry", "Tools AI, aplikasi, dan motion graphic."],
  ["galihlabs", "galihlabs", "Dokumenter sosial, politik, dan ekonomi."],
  ["gatra", "Gatra.Cinema", "Review serta teori film dan anime."],
  ["gatranesia", "Gatranesia ID", "Trivia sehari-hari dalam animasi 3D."],
];
const tools = [
  ["Website dan dashboard BALLOP", 'Katalog, event, dan jurnal di <a href="https://ballop.web.id">ballop.web.id</a>, plus dashboard internal untuk penjualan, stok, iklan, dan laporan.'],
  ["Tracking Konten", "Dashboard yang membaca data Instagram, TikTok, dan YouTube langsung dari Google Sheets."],
  ["Clipper Kinetik Galih", "Mesin video yang mengubah potongan podcast jadi clip vertikal dengan teks kinetik."],
  ["Kelas Bikin Konten Pakai AI", "Video kelas dari menulis brief, mengisi suara, sampai membaca data konten."],
];
const day = [
  ["Stok", "Samakan toko dengan gudang"], ["Pesanan", "Tarik dari tiga marketplace"], ["Income", "Cek dana cair dan potongan"],
  ["Iklan", "Catat belanja dan saldo"], ["LIVE", "Baca hasil setiap sesi"], ["Laporan", "Rangkum dan tindak lanjuti"],
];
const logos = [["shopee.png","Shopee"],["tiktok.png","TikTok Shop"],["tokopedia.svg","Tokopedia",1],["meta.svg","Meta Ads"],["googlesheets.svg","Google Sheets"],["claude.png","Claude"],["supabase.svg","Supabase"],["vercel.png","Vercel"],["github.png","GitHub"]];

const put = (id, rows, f) => document.getElementById(id).innerHTML = rows.map(f).join("");
const max = Math.max(...videos.map(v => v[1]));
put("jobs", jobs, ([t, d]) => `<div><b>${t}</b><p>${d}</p></div>`);
put("bars", videos, ([t, v, u]) => `<li><a href="${u}">${t}<span>${v.toLocaleString("id-ID")} rb</span></a><i style="width:${v / max * 100}%"></i></li>`);
put("chan", channels, ([f, t, d]) => `<div><img src="img/logo/${f}.png" alt="Logo ${t}"><p>${d}</p></div>`);
put("tools", tools, ([t, d]) => `<div><b>${t}</b><p>${d}</p></div>`);
put("day", day, ([t, d]) => `<li><b>${t}</b>${d}</li>`);
put("logos", logos, ([f, t, wordmark]) => `<li><img src="img/logo/${f}" alt="${wordmark ? t : ""}">${wordmark ? "" : t}</li>`);
