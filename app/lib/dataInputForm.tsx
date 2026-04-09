const DataInputForm = [
  {
    category: "Pendidikan",
    sub: "Silabus",
    fields: [
      { name: "judul", label: "Judul Silabus", type: "text", placeholder: "Contoh: Silabus Matematika Kelas 10" },
      { name: "mataPelajaran", label: "Mata Pelajaran", type: "text", placeholder: "Contoh: Matematika" },
      { name: "tingkat", label: "Tingkat / Kelas", type: "text", placeholder: "Contoh: Kelas 10 SMA" },
      { name: "semester", label: "Semester", type: "select", placeholder: "", options: ["Semester 1", "Semester 2"] },
      { name: "kompetensiDasar", label: "Kompetensi Dasar", type: "textarea", placeholder: "Tuliskan kompetensi dasar..." },
      { name: "tujuanPembelajaran", label: "Tujuan Pembelajaran", type: "textarea", placeholder: "Tuliskan tujuan pembelajaran..." },
    ],
  },
  {
    category: "Pendidikan",
    sub: "Materi",
    fields: [
      { name: "judulMateri", label: "Judul Materi", type: "text", placeholder: "Contoh: Pengantar Aljabar" },
      { name: "mataPelajaran", label: "Mata Pelajaran", type: "text", placeholder: "Contoh: Matematika" },
      { name: "tingkat", label: "Tingkat / Kelas", type: "text", placeholder: "Contoh: Kelas 10 SMA" },
      { name: "deskripsi", label: "Deskripsi Materi", type: "textarea", placeholder: "Jelaskan isi materi secara singkat..." },
      { name: "format", label: "Format Output", type: "select", placeholder: "", options: ["Ringkasan", "Penjelasan Lengkap", "Poin-poin", "Contoh Soal"] },
    ],
  },
  {
    category: "Pendidikan",
    sub: "Kursus Online",
    fields: [
      { name: "judulKursus", label: "Judul Kursus", type: "text", placeholder: "Contoh: Belajar React dari Nol" },
      { name: "targetAudiens", label: "Target Audiens", type: "text", placeholder: "Contoh: Pemula, Developer Junior" },
      { name: "durasi", label: "Durasi Kursus", type: "text", placeholder: "Contoh: 4 minggu, 10 jam" },
      { name: "platform", label: "Platform", type: "text", placeholder: "Contoh: Udemy, YouTube, Website" },
      { name: "deskripsi", label: "Deskripsi Kursus", type: "textarea", placeholder: "Jelaskan isi dan manfaat kursus..." },
      { name: "modulList", label: "Daftar Modul", type: "textarea", placeholder: "Tuliskan modul-modul yang akan dibuat..." },
    ],
  },
  {
    category: "Pendidikan",
    sub: "Bank Soal",
    fields: [
      { name: "mataPelajaran", label: "Mata Pelajaran", type: "text", placeholder: "Contoh: Fisika" },
      { name: "tingkat", label: "Tingkat / Kelas", type: "text", placeholder: "Contoh: Kelas 11 SMA" },
      { name: "topik", label: "Topik", type: "text", placeholder: "Contoh: Gerak Lurus Beraturan" },
      { name: "jumlahSoal", label: "Jumlah Soal", type: "number", placeholder: "Contoh: 20" },
      { name: "tipeSoal", label: "Tipe Soal", type: "select", placeholder: "", options: ["Pilihan Ganda", "Essay", "Benar/Salah", "Isian Singkat"] },
      { name: "tingkatKesulitan", label: "Tingkat Kesulitan", type: "select", placeholder: "", options: ["Mudah", "Sedang", "Sulit"] },
    ],
  },
  {
    category: "Pendidikan",
    sub: "Quiz / Ujian",
    fields: [
      { name: "judulQuiz", label: "Judul Quiz", type: "text", placeholder: "Contoh: Quiz Bab 3 - Kimia" },
      { name: "mataPelajaran", label: "Mata Pelajaran", type: "text", placeholder: "Contoh: Kimia" },
      { name: "topik", label: "Topik", type: "text", placeholder: "Contoh: Ikatan Kimia" },
      { name: "jumlahSoal", label: "Jumlah Soal", type: "number", placeholder: "Contoh: 10" },
      { name: "durasi", label: "Durasi (menit)", type: "number", placeholder: "Contoh: 30" },
      { name: "instruksi", label: "Instruksi Tambahan", type: "textarea", placeholder: "Tuliskan instruksi khusus jika ada..." },
    ],
  },
  {
    category: "Pendidikan",
    sub: "Research",
    fields: [
      { name: "judulPenelitian", label: "Judul Penelitian", type: "text", placeholder: "Contoh: Pengaruh Media Sosial terhadap Prestasi Belajar" },
      { name: "bidang", label: "Bidang Ilmu", type: "text", placeholder: "Contoh: Psikologi Pendidikan" },
      { name: "tujuan", label: "Tujuan Penelitian", type: "textarea", placeholder: "Jelaskan tujuan penelitian..." },
      { name: "metode", label: "Metode Penelitian", type: "select", placeholder: "", options: ["Kualitatif", "Kuantitatif", "Mixed Method"] },
      { name: "outputYangDiinginkan", label: "Output yang Diinginkan", type: "select", placeholder: "", options: ["Abstrak", "Latar Belakang", "Tinjauan Pustaka", "Kerangka Teori", "Kesimpulan"] },
    ],
  },

  // ─── BISNIS ───────────────────────────────────────────────────────────────

  {
    category: "Bisnis",
    sub: "Branding",
    fields: [
      { name: "namaBrand", label: "Nama Brand", type: "text", placeholder: "Contoh: Astena" },
      { name: "industri", label: "Industri", type: "text", placeholder: "Contoh: Teknologi, Fashion, Kuliner" },
      { name: "targetPasar", label: "Target Pasar", type: "text", placeholder: "Contoh: Usia 18-35, milenial" },
      { name: "nilaiUtama", label: "Nilai Utama Brand", type: "textarea", placeholder: "Contoh: Inovatif, Terpercaya, Modern" },
      { name: "outputYangDiinginkan", label: "Output yang Diinginkan", type: "select", placeholder: "", options: ["Tagline", "Brand Story", "Brand Voice", "Nama Produk", "Deskripsi Brand"] },
    ],
  },
  {
    category: "Bisnis",
    sub: "CS",
    fields: [
      { name: "namaBisnis", label: "Nama Bisnis", type: "text", placeholder: "Contoh: Toko Online XYZ" },
      { name: "produkLayanan", label: "Produk / Layanan", type: "text", placeholder: "Contoh: Sepatu, Software, Jasa Desain" },
      { name: "situasi", label: "Situasi / Keluhan", type: "textarea", placeholder: "Jelaskan situasi atau keluhan pelanggan..." },
      { name: "toneBahasa", label: "Tone Bahasa", type: "select", placeholder: "", options: ["Formal", "Ramah", "Profesional", "Santai"] },
      { name: "outputYangDiinginkan", label: "Output yang Diinginkan", type: "select", placeholder: "", options: ["Template Balasan", "FAQ", "Skrip Chat", "Email Balasan"] },
    ],
  },
  {
    category: "Bisnis",
    sub: "Marketing",
    fields: [
      { name: "namaProduk", label: "Nama Produk / Layanan", type: "text", placeholder: "Contoh: Aplikasi Keuangan" },
      { name: "targetAudiens", label: "Target Audiens", type: "text", placeholder: "Contoh: UKM, ibu rumah tangga" },
      { name: "tujuanKampanye", label: "Tujuan Kampanye", type: "select", placeholder: "", options: ["Brand Awareness", "Lead Generation", "Penjualan", "Retensi Pelanggan"] },
      { name: "channel", label: "Channel Marketing", type: "text", placeholder: "Contoh: Instagram, Email, TikTok" },
      { name: "pesanUtama", label: "Pesan Utama", type: "textarea", placeholder: "Apa yang ingin disampaikan kepada audiens?" },
    ],
  },
  {
    category: "Bisnis",
    sub: "Copywriting",
    fields: [
      { name: "produkLayanan", label: "Produk / Layanan", type: "text", placeholder: "Contoh: Suplemen Kesehatan" },
      { name: "targetAudiens", label: "Target Audiens", type: "text", placeholder: "Contoh: Pria 30-50 tahun" },
      { name: "tujuan", label: "Tujuan Copy", type: "select", placeholder: "", options: ["Menjual", "Mengedukasi", "Membangun Kepercayaan", "Viral"] },
      { name: "platform", label: "Platform", type: "text", placeholder: "Contoh: Landing Page, Instagram, Email" },
      { name: "toneBahasa", label: "Tone Bahasa", type: "select", placeholder: "", options: ["Persuasif", "Emosional", "Informatif", "Humor"] },
      { name: "pointPenting", label: "Poin Penting Produk", type: "textarea", placeholder: "Tuliskan keunggulan produk..." },
    ],
  },
  {
    category: "Bisnis",
    sub: "Analyst",
    fields: [
      { name: "topikAnalisis", label: "Topik Analisis", type: "text", placeholder: "Contoh: Tren Penjualan Q1 2024" },
      { name: "industri", label: "Industri", type: "text", placeholder: "Contoh: E-commerce, Fintech" },
      { name: "dataYangAda", label: "Data yang Tersedia", type: "textarea", placeholder: "Jelaskan data atau konteks yang dimiliki..." },
      { name: "tujuanAnalisis", label: "Tujuan Analisis", type: "textarea", placeholder: "Apa yang ingin diketahui dari analisis ini?" },
      { name: "outputYangDiinginkan", label: "Output yang Diinginkan", type: "select", placeholder: "", options: ["Ringkasan Insight", "Rekomendasi", "Laporan", "Visualisasi Data"] },
    ],
  },
  {
    category: "Bisnis",
    sub: "Product",
    fields: [
      { name: "namaProduk", label: "Nama Produk", type: "text", placeholder: "Contoh: Aplikasi Manajemen Tugas" },
      { name: "masalahYangDipecahkan", label: "Masalah yang Dipecahkan", type: "textarea", placeholder: "Jelaskan pain point pengguna..." },
      { name: "targetPengguna", label: "Target Pengguna", type: "text", placeholder: "Contoh: Tim startup, freelancer" },
      { name: "fiturUtama", label: "Fitur Utama", type: "textarea", placeholder: "Tuliskan fitur-fitur utama produk..." },
      { name: "outputYangDiinginkan", label: "Output yang Diinginkan", type: "select", placeholder: "", options: ["PRD", "User Story", "Roadmap", "Competitive Analysis"] },
    ],
  },
  {
    category: "Bisnis",
    sub: "Sales",
    fields: [
      { name: "produkLayanan", label: "Produk / Layanan", type: "text", placeholder: "Contoh: Software Akuntansi" },
      { name: "targetProspek", label: "Target Prospek", type: "text", placeholder: "Contoh: CFO perusahaan menengah" },
      { name: "keunggulan", label: "Keunggulan Produk", type: "textarea", placeholder: "Apa yang membedakan produk Anda?" },
      { name: "outputYangDiinginkan", label: "Output yang Diinginkan", type: "select", placeholder: "", options: ["Skrip Sales", "Email Outreach", "Proposal", "Objection Handling"] },
    ],
  },
  {
    category: "Bisnis",
    sub: "Ads",
    fields: [
      { name: "namaProduk", label: "Nama Produk / Layanan", type: "text", placeholder: "Contoh: Kursus Online Desain" },
      { name: "targetAudiens", label: "Target Audiens", type: "text", placeholder: "Contoh: Usia 20-35, tertarik desain" },
      { name: "platform", label: "Platform Iklan", type: "select", placeholder: "", options: ["Google Ads", "Meta Ads", "TikTok Ads", "YouTube Ads"] },
      { name: "tujuanIklan", label: "Tujuan Iklan", type: "select", placeholder: "", options: ["Traffic", "Konversi", "Brand Awareness", "Engagement"] },
      { name: "anggaran", label: "Anggaran (opsional)", type: "text", placeholder: "Contoh: Rp 500.000 / hari" },
      { name: "pesanUtama", label: "Pesan Utama", type: "textarea", placeholder: "Apa yang ingin disampaikan dalam iklan?" },
    ],
  },
  {
    category: "Bisnis",
    sub: "HR",
    fields: [
      { name: "posisi", label: "Posisi / Jabatan", type: "text", placeholder: "Contoh: Frontend Developer" },
      { name: "industri", label: "Industri", type: "text", placeholder: "Contoh: Teknologi" },
      { name: "kebutuhan", label: "Kebutuhan HR", type: "select", placeholder: "", options: ["Job Description", "Interview Questions", "Onboarding Plan", "Kebijakan Perusahaan", "Evaluasi Kinerja"] },
      { name: "kualifikasi", label: "Kualifikasi yang Dibutuhkan", type: "textarea", placeholder: "Tuliskan kualifikasi dan skill yang dibutuhkan..." },
    ],
  },
  {
    category: "Bisnis",
    sub: "Content",
    fields: [
      { name: "topik", label: "Topik Konten", type: "text", placeholder: "Contoh: Tips Produktivitas Kerja" },
      { name: "targetAudiens", label: "Target Audiens", type: "text", placeholder: "Contoh: Profesional muda" },
      { name: "platform", label: "Platform", type: "text", placeholder: "Contoh: Blog, LinkedIn, Newsletter" },
      { name: "toneBahasa", label: "Tone Bahasa", type: "select", placeholder: "", options: ["Formal", "Santai", "Inspiratif", "Edukatif", "Humor"] },
      { name: "panjangKonten", label: "Panjang Konten", type: "select", placeholder: "", options: ["Pendek (< 300 kata)", "Sedang (300-700 kata)", "Panjang (> 700 kata)"] },
      { name: "pointPenting", label: "Poin yang Ingin Disampaikan", type: "textarea", placeholder: "Tuliskan poin-poin utama konten..." },
    ],
  },
  {
    category: "Bisnis",
    sub: "Ide Bisnis",
    fields: [
      { name: "bidangMinat", label: "Bidang / Minat", type: "text", placeholder: "Contoh: Kuliner, Teknologi, Pendidikan" },
      { name: "modal", label: "Estimasi Modal", type: "select", placeholder: "", options: ["< 1 Juta", "1-10 Juta", "10-50 Juta", "> 50 Juta"] },
      { name: "targetPasar", label: "Target Pasar", type: "text", placeholder: "Contoh: Pelajar, ibu rumah tangga, UMKM" },
      { name: "masalahYangInginDipecahkan", label: "Masalah yang Ingin Dipecahkan", type: "textarea", placeholder: "Jelaskan masalah yang ingin diselesaikan..." },
      { name: "outputYangDiinginkan", label: "Output yang Diinginkan", type: "select", placeholder: "", options: ["Ide Bisnis", "Analisis SWOT", "Model Bisnis", "Rencana Awal"] },
    ],
  },
  {
    category: "Bisnis",
    sub: "Social",
    fields: [
      { name: "namaBrand", label: "Nama Brand / Akun", type: "text", placeholder: "Contoh: @astenaai" },
      { name: "platform", label: "Platform", type: "select", placeholder: "", options: ["Instagram", "TikTok", "Twitter/X", "LinkedIn", "Facebook"] },
      { name: "topik", label: "Topik / Niche", type: "text", placeholder: "Contoh: Teknologi, Lifestyle, Bisnis" },
      { name: "tujuan", label: "Tujuan", type: "select", placeholder: "", options: ["Menambah Followers", "Engagement", "Brand Awareness", "Penjualan"] },
      { name: "toneBahasa", label: "Tone Bahasa", type: "select", placeholder: "", options: ["Santai", "Profesional", "Humor", "Inspiratif"] },
      { name: "outputYangDiinginkan", label: "Output yang Diinginkan", type: "select", placeholder: "", options: ["Caption", "Ide Konten", "Content Calendar", "Hashtag Strategy"] },
    ],
  },
];

export default DataInputForm;