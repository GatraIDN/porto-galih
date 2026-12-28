// Semua isi yang sering berubah ada di sini.
const jobs = [
  ["Iklan berbayar", "Merencanakan dan mengoptimalkan Shopee Ads, TikTok GMV Max, dan Meta Ads."],
  ["Anggaran", "Mengatur saldo dan belanja iklan setiap hari."],
  ["Promosi", "Menyusun voucher, flash sale, dan promo LIVE."],
  ["Halaman produk", "Memperbaiki halaman produk, kunjungan, dan tingkat konversi toko."],
  ["Brief konten", "Menentukan kebutuhan konten dari hasil campaign sebelumnya."],
  ["Laporan", "Merangkum penjualan, biaya iklan, dan langkah berikutnya."],
];
const tt = "https://www.tiktok.com/@galihry.id/video/";
const videos = [ // judul, views (ribu), link
  ["Motion graphic yang seluruhnya dibuat dengan Claude, TikTok", 421.3, tt + "7696009626147376402"],
  ["Kloning suara gratis tanpa ElevenLabs, TikTok", 387.2, tt + "7697100224610716929"],
  ["Mengubah teks menjadi suara di Google AI Studio, TikTok", 291.3, tt + "7696094994033167623"],
  ["Sulih suara gratis tanpa ElevenLabs, Instagram", 275, "https://www.instagram.com/reel/DeikGXGx3AR/"],
  ["Tutorial motion graphic dengan Remotion, TikTok", 262.7, tt + "7696369920761793798"],
];
const channels = [
  ["galihry", "Galihry", "Tools AI, aplikasi, dan motion graphic."],
  ["galihlabs", "galihlabs", "Dokumenter sosial, politik, dan ekonomi."],
  ["gatra", "Gatra.Cinema", "Review serta teori film dan anime."],
  ["gatranesia", "Gatranesia ID", "Trivia sehari-hari dalam animasi 3D."],
];
const tools = [
  ["Website dan dashboard BALLOP", 'Katalog, event, dan jurnal di <a href="https://ballop.web.id" target="_blank" rel="noopener">ballop.web.id</a>, plus dashboard internal untuk penjualan, stok, iklan, dan laporan.'],
  ["Tracking Konten", "Dashboard yang membaca data Instagram, TikTok, dan YouTube langsung dari Google Sheets."],
  ["Clipper Kinetik Galih", "Mesin video yang mengubah potongan podcast menjadi klip vertikal dengan teks kinetik."],
  ["Kelas Membuat Konten dengan AI", "Video kelas, mulai dari menulis brief, mengisi suara, hingga membaca data konten."],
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
  ["Media sosial", "Merencanakan konten yang sesuai dengan karakter tiap kanal.", ["Menentukan tema, jadwal, dan gaya bahasa konten", "Mengikuti tren dan membaca data penonton", "Mengelola empat kanal konten sendiri"], [L.tiktok, L.meta, L.trends]],
  ["Video dan desain", "Membuat video pendek, dokumenter, dan materi promosi.", ["Menulis naskah dan brief visual", "Menyunting video serta membuat motion graphic", "Menyiapkan thumbnail dan materi toko"], [L.capcut, L.canva, L.claude]],
  ["Kreator dan proyek", "Menghubungkan kreator, komunitas, dan tim dalam satu jadwal.", ["Menyusun daftar kandidat dan panduan afiliasi", "Mengatur jadwal, brief, dan sampel", "Menyusun laporan bulanan"], [L.tiktok, L.trello, L.sheets]],
];
const shoes = [["hblue","biru","#4a9fe0"],["hpink","merah muda","#ee7fb4"],["hwhite","putih","#f1f3f5"],["hblack","hitam","#2b2c31"]];
// Simulasi: [nama, warna]. Angkanya buatan, bukan data asli.
const ads = [["Iklan pencarian","#2f8fe0"],["Iklan video","#e0457b"],["Iklan LIVE","#1f9d72"]];
const chats = [
  ["Apa pekerjaan Anda?", "Saya menangani digital marketing dan e-commerce BALLOP Indonesia, mulai dari iklan, promosi, dan stok hingga laporan.", "ballop"],
  ["Apa saja keahlian Anda?", "Marketplace, iklan digital, media sosial, video, serta pengelolaan kreator. Rinciannya dapat Anda lihat di sini.", "keahlian"],
  ["Boleh lihat contoh konten?", "Tentu. Video Galihry yang paling ramai telah ditonton 421,3 ribu kali di TikTok.", "video"],
  ["Bagaimana cara menghubungi Anda?", 'Silakan kirim <a href="https://www.instagram.com/galihry.id/" target="_blank" rel="noopener">DM Instagram ke @galihry.id</a>.'],
];
