# DevExpert Q&A Community Platform 🚀

**DevExpert** adalah platform portofolio profesional dan komunitas diskusi Tanya-Jawab (Q&A) yang dirancang khusus untuk para pengembang web, desainer UI/UX, praktisi cloud/DevOps, serta profesional IT. Platform ini menggunakan arsitektur multipage modern, responsif, dan terstruktur rapi.

---

## 🎨 Skema Warna & Desain

- **Warna Utama**: Slate Navy (`#0f172a`, `#1e293b`) — Memberikan kesan tepercaya, modern, dan profesional.
- **Latar Belakang**: Putih & Abu-abu Terang (`#f8fafc`, `#ffffff`).
- **Aksen Penanda**: 
  - Blue Accent (`#2563eb`) — Tombol aksi utama & tautan aktif.
  - Mint Green (`#10b981`) — Penanda status jawaban terverifikasi (*Verified Solution*) & indikator pakar.
- **Tipografi**: *Plus Jakarta Sans* / Sans-serif modern.

---

## 📁 Struktur Direktori Proyek

```text
project-qa-community/
├── css/
│   └── style.css          # Stylesheet utama (layout, variabel warna, responsive UI)
├── js/
│   └── main.js            # Skrip JavaScript interaktif (vote, accordion, toggle modal)
├── index.html             # Halaman 1: Beranda & Activity Feed Utama
├── topics.html            # Halaman 2: Direktori Kategori & Topik Diskusi
├── forum.html             # Halaman 3: Forum Tanya-Jawab Utama (Q&A Feed)
├── leaders.html           # Halaman 4: Leaderboard Anggota & Profil Pakar
└── faq.html               # Halaman 5: Etika Komunitas, FAQ & Form Laporan
```

---

## 📄 Ringkasan 5 Halaman Utama

### 1. Beranda & Feed Utama (`index.html`)
- **Hero Section**: Banner penyambut interaktif dengan pencarian cepat (*quick search*) dan tombol pemicu *Ajukan Pertanyaan Baru*.
- **Statistik Komunitas**: Ringkasan data (Total Pertanyaan, Jawaban Terverifikasi, dan Anggota Aktif).
- **Trending & Diskusi Populer**: Daftar pertanyaan terbanyak dibahas lengkap dengan badge kategori, jumlah balasan, serta status *Verified Answer*.
- **Sidebar**: Topik terpopuler minggu ini dan kontributor paling aktif.

### 2. Kategori & Topik Diskusi (`topics.html`)
- **Filter & Search Bar**: Filter pencarian spesifik untuk memisahkan ranah keahlian.
- **Grid Kategori**: Kartu visual untuk Web Dev, UI/UX Design, Cloud/DevOps, AI & Data Science, serta Bisnis IT.
- **Interaksi**: Tombol status `+ Ikuti Topik` interaktif.

### 3. Forum Tanya-Jawab Utama (`forum.html`)
- **Tab Filter Thread**: Navigasi berdasarkan *Terbaru*, *Belum Terjawab*, dan *Solusi Terverifikasi*.
- **Area Interaktif**: Penghitung *Upvote/Downvote* real-time berbasis JavaScript serta informasi pembuat thread.

### 4. Anggota & Pakar Komunitas (`leaders.html`)
- **Leaderboard Top Kontributor**: Papan peringkat mingguan/bulanan berdasarkan akumulasi poin reputasi.
- **Grid Profil Pakar**: Kartu keahlian ahli dengan opsi tombol *Tanyakan Langsung*.
- **System Badges**: Penjelasan hierarki anggota (*Contributor*, *Expert*, *Moderator*, *Master Solver*).

### 5. Panduan Komunitas & FAQ (`faq.html`)
- **Community Guidelines**: Etika penulisan pertanyaan, larangan spam, dan panduan diskusi profesional.
- **Akordeon FAQ**: Sistem Tanya-Jawab interaktif yang dapat di-expand/collapse.
- **Formulir Laporan**: Form kontak langsung ke tim moderator untuk melaporkan pelanggaran atau kendala teknis.

---

## ⚡ Cara Menjalankan Proyek

1. **Clone atau Unduh Repository**:
   Unduh seluruh file proyek dan pastikan struktur foldernya sesuai dengan arsitektur di atas.
2. **Jalankan via Browser**:
   Buka file `index.html` langsung pada peramban favorit Anda (Chrome, Firefox, Edge, Safari).
3. *(Opsional)* **Live Server**:
   Gunakan ekstensi **Live Server** di VS Code untuk pengalaman pratinjau yang lebih lancar (*auto-reload*).

---

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Semantik & SEO-friendly.
- **CSS3 / Tailwind-inspired CSS**: Variabel CSS kustom, Flexbox, dan Grid Layout.
- **JavaScript (ES6+)**: Event listeners, manipulatof DOM, akordeon interaktif, dan counter vote.
- **FontAwesome 6**: Ikonografi modern.
- **Google Fonts**: Plus Jakarta Sans.

---

## 🤝 Kontribusi & Lisensi

Platform ini bersifat *open-source*. Silakan salin, modifikasi, dan kembangkan sesuai kebutuhan portofolio maupun proyek komunitas Anda.