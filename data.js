// Semua isi yang sering berubah ada di sini.
const roles = ["Iklan", "Pelaporan penjualan", "Operasional penuh"];
const adTasks = ["Menyiapkan dan menjalankan iklan", "Memantau belanja, klik, dan hasil iklan", "Menyesuaikan anggaran dan materi iklan"];
const brands = [ // gambar, nama, nomor peran, ringkasan, tugas, angka
  ["ballop.webp", "Ballop", 2, "Saya menangani seluruh operasional toko online, dari iklan hingga stok.", ["Mengelola iklan, voucher, flash sale, dan promo LIVE", "Menjaga halaman produk dan stok tetap akurat", "Memeriksa pesanan dan pendapatan, lalu menyusun laporan"], [["41", "varian lolos campaign akhir tahun Shopee"], ["200", "kreator di daftar kandidat afiliasi"], ["48", "produk yang stoknya cocok dengan gudang"]]],
  ["blackrouge.webp", "Black Rouge", 0, "Saya menangani periklanan untuk Black Rouge.", adTasks],
  ["modrina.webp", "Modrína", 0, "Saya menangani periklanan untuk Modrína.", adTasks],
  ["seoulstudio.webp", "Seoul Studio", 0, "Saya menangani periklanan untuk Seoul Studio.", adTasks],
  ["eagle.svg", "Eagle", 1, "Saya menangani pelaporan penjualan untuk Eagle.", ["Mengumpulkan data penjualan dari marketplace", "Membandingkan hasil antarperiode", "Merangkum temuan dalam laporan"]],
  ["biosoop.webp", "Biosoop", 0, "Saya menangani periklanan untuk Biosoop.", adTasks],
  ["yoajung.webp", "Yoajung", 0, "Saya menangani periklanan untuk Yoajung.", adTasks],
];
const duties = [ // langkah harian per peran, urutannya sama dengan roles
  [["Periksa", "Melihat belanja dan hasil iklan hari sebelumnya."], ["Bandingkan", "Menilai klik, pesanan, dan ROAS tiap iklan."], ["Sesuaikan", "Mengubah anggaran, target, atau materi."], ["Catat", "Menulis perubahan dan hasilnya."]],
  [["Kumpulkan", "Menarik data penjualan dari dasbor toko."], ["Rapikan", "Memeriksa angka dan menyamakan format."], ["Bandingkan", "Melihat perubahan antarperiode."], ["Laporkan", "Merangkum temuan untuk tim."]],
  [["Stok", "Menyamakan stok toko dengan gudang."], ["Pesanan", "Memeriksa pesanan dari tiga marketplace."], ["Iklan dan promo", "Mengatur anggaran, voucher, dan flash sale."], ["Pendapatan", "Memeriksa dana cair, potongan, dan laporan."]],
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
// Simulasi: [nama, warna]. Angkanya buatan, bukan data asli.
const ads = [["Iklan pencarian","#2f8fe0"],["Iklan video","#e0457b"],["Iklan LIVE","#1f9d72"]];
const chats = [
  ["Apa pekerjaan Anda?", "Saya menangani digital marketing dan e-commerce BALLOP Indonesia. Saya juga pernah menangani beberapa brand di agensi Bizhive.", "ballop"],
  ["Apa saja keahlian Anda?", "Marketplace, iklan digital, media sosial, materi promosi, serta pengelolaan kreator. Rinciannya dapat Anda lihat di sini.", "keahlian"],
  ["Brand apa saja yang sudah Anda tangani?", "Ballop, Black Rouge, Modrína, Seoul Studio, Eagle, Biosoop, dan Yoajung.", "agensi"],
  ["Bagaimana cara menghubungi Anda?", 'Silakan hubungi saya lewat <a href="https://wa.me/6281915902719" target="_blank" rel="noopener">WhatsApp</a>, <a href="https://www.instagram.com/dgalihputra/" target="_blank" rel="noopener">Instagram</a>, atau <a href="mailto:akun.galih.putra@gmail.com">email</a>.'],
];
const notes = [ // aplikasi, judul, isi
  ["agensi", "Pengalaman agensi", "Lihat tujuh brand yang pernah saya tangani dan peran saya."],
  ["iklan", "Simulasi iklan", "Coba bagi anggaran dan kejar hasil terbaik."],
  ["chat", "Kontak", "Hubungi saya lewat WhatsApp, Instagram, atau email."],
];
