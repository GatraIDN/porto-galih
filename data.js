// Semua isi yang sering berubah ada di sini.
const jobs = [
  ["Iklan berbayar", "Merencanakan dan mengoptimalkan Shopee Ads, TikTok GMV Max, dan Meta Ads."],
  ["Anggaran", "Mengatur saldo dan belanja iklan setiap hari."],
  ["Promosi", "Menyusun voucher, flash sale, dan promo LIVE."],
  ["Halaman produk", "Memperbaiki halaman produk, kunjungan, dan tingkat konversi toko."],
  ["Brief konten", "Menentukan kebutuhan konten dari hasil campaign sebelumnya."],
  ["Laporan", "Merangkum penjualan, biaya iklan, dan langkah berikutnya."],
];
const proofs = [ // judul tombol, keterangan, angka
  ["Brand A, Shopee 12.12", "Brand A, 12 Desember 2026", [["Penjualan", "Rp336,1 juta"], ["Pesanan", "1.153"], ["Pengunjung", "54.586"], ["Konversi pesanan", "1,23%"]]],
  ["Brand A, Shopee 25.12", "Brand A, 25 Desember 2026", [["Penjualan", "Rp131,7 juta"], ["Pesanan", "465"], ["Pengunjung", "42.857"], ["Konversi pesanan", "0,70%"]]],
  ["TikTok Shop, campaign 1", "Dasbor campaign TikTok Shop", [["GMV", "Rp64,5 juta"], ["Pesanan SKU", "259"], ["Klik produk", "25.270"], ["CTOR", "1,02%"]]],
  ["TikTok Shop, campaign 2", "Dasbor campaign TikTok Shop", [["GMV", "Rp25,8 juta"], ["Pesanan SKU", "84"], ["Klik produk", "12.787"], ["CTOR", "0,66%"]]],
  ["Brand B, Shopee 12.12", "Brand B, 12 Desember 2026", [["Penjualan", "Rp14,7 juta"], ["Pesanan", "355"], ["Pengunjung", "4.267"], ["Konversi pesanan", "4,07%"]]],
];
const tools = [
  ["Website dan dashboard BALLOP", 'Katalog, event, dan jurnal di <a href="https://ballop.web.id" target="_blank" rel="noopener">ballop.web.id</a>, plus dashboard internal untuk penjualan, stok, iklan, dan laporan.'],
  ["Tracking Konten", "Dashboard yang membaca data Instagram, TikTok, dan YouTube langsung dari Google Sheets."],
];
const day = [
  ["Stok", "Menyamakan stok toko dengan gudang"], ["Pesanan", "Menarik pesanan dari tiga marketplace"], ["Pendapatan", "Memeriksa dana cair dan potongan"],
  ["Iklan", "Mencatat belanja, ROAS, dan saldo"], ["LIVE", "Membaca hasil setiap sesi"], ["Laporan", "Merangkum hasil dan tindak lanjut"],
];
const flow = [
  ["Riset", "Memeriksa produk, harga, kata kunci, dan toko pesaing."],
  ["Rencana", "Menetapkan target, anggaran, jadwal, dan stok promo."],
  ["Persiapan", "Merapikan halaman produk serta menyusun brief untuk tim konten dan kreator."],
  ["Pelaksanaan", "Mendaftarkan produk ke campaign, lalu mengaktifkan voucher, flash sale, dan iklan."],
  ["Evaluasi", "Menilai hasil per iklan, lalu menentukan anggaran berikutnya."],
];
const L = {
  shopee: ["shopee.png", "Shopee"], tiktok: ["tiktokshop.png", "TikTok Shop"], tokopedia: ["tokopedia.svg", "Tokopedia", 1],
  meta: ["meta.png", "Meta", 1], sheets: ["sheets.png", "Google Sheets"], trends: ["trends.png", "Google Trends"],
  canva: ["canva.png", "Canva"], capcut: ["capcut.png", "CapCut"], trello: ["trello.png", "Trello"], claude: ["claude.png", "Claude"],
  supabase: ["supabase.svg", "Supabase"], vercel: ["vercel.png", "Vercel"], github: ["github.png", "GitHub"],
};
const market = [L.shopee, L.tiktok, L.tokopedia];
const logos = [L.sheets, L.claude, L.supabase, L.vercel, L.github];
const skills = [ // nama, ringkasan, tugas, alat
  ["Marketplace", "Menjaga toko tetap rapi, stok akurat, dan produk mudah ditemukan.", ["Mengoptimalkan judul, foto, dan halaman produk", "Mengatur voucher, flash sale, dan campaign", "Menyelaraskan stok, pesanan, dan pendapatan"], [L.shopee, L.tiktok, L.tokopedia]],
  ["Iklan digital", "Mengarahkan anggaran ke iklan yang memberi hasil paling baik.", ["Mengelola Shopee Ads, TikTok GMV Max, dan Meta Ads", "Memantau belanja, klik, pesanan, dan ROAS setiap hari", "Menambah atau mengurangi anggaran berdasarkan hasil"], [L.shopee, L.tiktok, L.meta]],
  ["Media sosial", "Merencanakan konten yang sesuai dengan karakter tiap kanal.", ["Menentukan tema, jadwal, dan gaya bahasa konten", "Mengikuti tren dan membaca data penonton", "Menyelaraskan konten dengan jadwal promosi"], [L.tiktok, L.meta, L.trends]],
  ["Materi promosi", "Menyiapkan materi yang mendukung penjualan dan iklan.", ["Menulis brief untuk foto dan video produk", "Menyiapkan banner dan gambar halaman produk", "Mengevaluasi materi iklan berdasarkan hasilnya"], [L.canva, L.capcut]],
  ["Kreator dan proyek", "Menghubungkan kreator, komunitas, dan tim dalam satu jadwal.", ["Menyusun daftar kandidat dan panduan afiliasi", "Mengatur jadwal, brief, dan sampel", "Menyusun laporan bulanan"], [L.tiktok, L.trello, L.sheets]],
];
const shoes = [["hblue","biru","#4a9fe0"],["hpink","merah muda","#ee7fb4"],["hwhite","putih","#f1f3f5"],["hblack","hitam","#2b2c31"]];
// Simulasi: [nama, warna]. Angkanya buatan, bukan data asli.
const ads = [["Iklan pencarian","#2f8fe0"],["Iklan video","#e0457b"],["Iklan LIVE","#1f9d72"]];
const chats = [
  ["Apa pekerjaan Anda?", "Saya menangani digital marketing dan e-commerce BALLOP Indonesia, mulai dari iklan, promosi, dan stok hingga laporan.", "ballop"],
  ["Apa saja keahlian Anda?", "Marketplace, iklan digital, media sosial, materi promosi, serta pengelolaan kreator. Rinciannya dapat Anda lihat di sini.", "keahlian"],
  ["Brand apa saja yang sudah Anda tangani?", "Beberapa brand di Shopee dan TikTok Shop, dengan nama yang saya samarkan. Salah satunya mencatat penjualan Rp336,1 juta di Shopee pada 12 Desember 2026.", "bukti"],
  ["Bagaimana cara menghubungi Anda?", 'Silakan hubungi saya lewat <a href="https://wa.me/6281915902719" target="_blank" rel="noopener">WhatsApp</a>, <a href="https://www.instagram.com/dgalihputra/" target="_blank" rel="noopener">Instagram</a>, atau <a href="mailto:akun.galih.putra@gmail.com">email</a>.'],
];
const notes = [ // aplikasi, judul, isi
  ["bukti", "Brand yang sudah saya tangani", "Penjualan salah satu brand mencapai Rp336,1 juta pada 12 Desember 2026."],
  ["iklan", "Simulasi iklan", "Coba bagi anggaran dan kejar hasil terbaik."],
  ["chat", "Kontak", "Hubungi saya lewat WhatsApp, Instagram, atau email."],
];
