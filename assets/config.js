/* =============================================================
   PENGATURAN WEBSITE — ubah data di file ini saja.
   ============================================================= */
window.CFG = {
  pondok: "Pondok Pesantren Al-Istiqomah Purwojati",
  pendek: "Al-Istiqomah Purwojati",
  yayasan: "Yayasan Al-Istiqomah Al-Islamiyah Banyumas",
  alamat: "Komplek Masjid Jamilah, Desa Karangtalun Lor RT 01 RW 03, Kec. Purwojati, Kab. Banyumas, Jawa Tengah",
  instagram: "mahadalistiqomahpurwojati",
  jenjang: ["TA", "MI", "Mutawasithoh", "Tsanawiyah"],
  jenjangKet: { TA: "Taman Anak · usia dini", MI: "Madrasah Ibtidaiyah · setingkat SD", Mutawasithoh: "Setingkat SMP", Tsanawiyah: "Setingkat SMA" },

  /* ---------- Program Orang Tua Asuh ---------- */
  hargaLembar: 50000,       // 1 lembar asuh
  lembarPerSantri: 9,       // kebutuhan 1 santri = 9 lembar
  periode: [                // pilihan lama pembayaran
    { id: "sekali", label: "Sekali", bulan: 1, ket: "infak satu kali" },
    { id: "bulanan", label: "Tiap bulan", bulan: 1, ket: "dibayar setiap bulan" },
    { id: "3", label: "3 bulan", bulan: 3, ket: "sekali bayar untuk 3 bulan" },
    { id: "6", label: "6 bulan", bulan: 6, ket: "sekali bayar untuk 6 bulan" },
    { id: "12", label: "12 bulan", bulan: 12, ket: "sekali bayar untuk 12 bulan" }
  ],

  // Pembayaran
  qris: "img/qris-contoh.svg",          // ganti dengan gambar QRIS asli, mis. "img/qris.png"
  bank: "BSI",
  rekening: "7000000000",               // nomor rekening KHUSUS program (CONTOH)
  namaRekening: "YAYASAN AL-ISTIQOMAH AL-ISLAMIYAH",

  // WhatsApp admin, format 62..., tanpa + dan spasi. Contoh: "6281234567890"
  waAdmin: "",
  // Link undangan grup / saluran WA pengingat bulanan (opsional)
  waGrup: "",

  // true selama data masih contoh (memunculkan keterangan "data contoh")
  dataContoh: true,

  /* Sumber data. Biarkan "data/....csv" untuk memakai file contoh.
     Setelah Google Sheets dipublikasikan sebagai CSV, tempel link-nya di sini.
     JANGAN publikasikan tab Donatur, Pemasukan, atau Data_Santri.          */
  data: {
    santriAsuh: "data/santri_asuh.csv",
    rekap: "data/rekap_jenjang.csv",
    laporan: "data/laporan.csv",
    galeri: "data/galeri.csv"
  }
};
