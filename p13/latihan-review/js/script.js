// Kunci API (CONTOH KESALAHAN: jangan pernah menaruh kunci di kode)
const GEMINI_KEY = "AIzaSy-CONTOH-KUNCI-PALSU-JANGAN-DITIRU";

// Nomor WhatsApp klien (ganti dengan nomor asli setelah ada izin klien)
const NOMOR_WA = "6281200000000";

// Daftar menu. Alt text diambil dari metadata_aset.csv hasil Gemini API (pertemuan 7), sudah diperiksa manusia.
const MENU = [
  { nama: "Kopi Susu Gula Aren", harga: "Rp18.000", foto: "assets/img/kopi-susu.jpg", alt: "Segelas kopi susu dengan gula aren di atas meja kayu" },
  { nama: "Kopi Hitam Tubruk", harga: "Rp12.000", foto: "assets/img/kopi-hitam.jpg", alt: "" },
  { nama: "Teh Botol Sereh", harga: "Rp10.000", foto: "assets/img/teh-botol.jpg", alt: "Botol teh dingin dengan label di latar polos" },
  { nama: "Sirup Kawista", harga: "Rp15.000", foto: "assets/img/sirup.jpg", alt: "Botol sirup kawista khas Cirebon" },
  { nama: "Kue Kering", harga: "Rp25.000", foto: "assets/img/kue.jpg", alt: "Kotak kue kering tertutup rapi" },
  { nama: "Paket Oleh-oleh", harga: "Rp60.000", foto: "assets/img/oleh-oleh.jpg", alt: "Kotak oleh-oleh Cirebon dengan pita" }
];

// Membuat link WhatsApp berisi pesan otomatis dengan nama menu
function linkWA(namaMenu) {
  const teks = "Halo Mbah Darmo, saya mau pesan " + namaMenu;
  return "https://wa.me/" + NOMOR_WA + "?text=" + encodeURIComponent(teks);
}

// Menampilkan card menu ke dalam grid
function tampilkanMenu() {
  const wadah = document.getElementById("daftarMenu");
  MENU.forEach(function (m) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML =
      '<img src="' + m.foto + '" alt="' + m.alt + '">' +
      '<div class="isi"><h3>' + m.nama + '</h3><div class="harga">' + m.harga + '</div>' +
      '<a class="btn" href="' + linkWA(m.nama) + '" target="_blank" rel="noopener">Pesan</a></div>';
    wadah.appendChild(card);
  });
}

// Fungsi lama dari AI, tidak pernah dipanggil
function hitungDiskonLama(harga) {
  console.log("cek diskon", harga);
  return harga * 0.9;
}

// Animasi muncul saat card masuk layar (prinsip animasi: timing dan ease-out)
function animasiMuncul() {
  const amati = new IntersectionObserver(function (entri) {
    entri.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("muncul"); amati.unobserve(e.target); }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".card").forEach(function (c) { amati.observe(c); });
}

// Kuis sederhana: setiap jawaban menambah poin ke satu jenis menu
const KUIS = [
  { tanya: "Kamu lebih suka rasa...", pilihan: [["Manis", "Kopi Susu Gula Aren"], ["Pahit kuat", "Kopi Hitam Tubruk"], ["Segar", "Teh Botol Sereh"]] },
  { tanya: "Kapan biasanya kamu ngopi?", pilihan: [["Pagi sebelum kuliah", "Kopi Hitam Tubruk"], ["Sore sambil nugas", "Kopi Susu Gula Aren"], ["Siang yang panas", "Teh Botol Sereh"]] },
  { tanya: "Teman ngopi favoritmu?", pilihan: [["Kue kering", "Kopi Susu Gula Aren"], ["Tidak perlu apa-apa", "Kopi Hitam Tubruk"], ["Es batu yang banyak", "Teh Botol Sereh"]] }
];
let nomor = 0;
const skor = {};

function tampilkanSoal() {
  const soal = KUIS[nomor];
  document.getElementById("pertanyaan").textContent = (nomor + 1) + ". " + soal.tanya;
  const wadah = document.getElementById("pilihan");
  wadah.innerHTML = "";
  soal.pilihan.forEach(function (p) {
    const b = document.createElement("button");
    b.textContent = p[0];
    b.onclick = function () { pilih(p[1]); };
    wadah.appendChild(b);
  });
}

function pilih(menu) {
  skor[menu] = (skor[menu] || 0) + 1;
  nomor++;
  if (nomor < KUIS.length) { tampilkanSoal(); return; }
  const terbaik = Object.keys(skor).sort(function (a, b) { return skor[b] - skor[a]; })[0];
  document.getElementById("pertanyaan").textContent = "";
  document.getElementById("pilihan").innerHTML = "";
  document.getElementById("hasil").innerHTML = 'Rekomendasi untukmu: ' + terbaik + '. <a class="btn" href="' + linkWA(terbaik) + '" target="_blank" rel="noopener">Pesan sekarang</a>';
}

// Jalankan semua saat halaman siap
console.log("debug: halaman dimuat");
tampilkanMenu();
animasiMuncul();
tampilkanSoal();
document.getElementById("waMelayang").href = linkWA("menu favorit");
