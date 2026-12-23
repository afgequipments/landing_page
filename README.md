# Portal Landing Page — Tes Praktik IT Support PT. IMAGO BSI

Landing page resmi yang digunakan sebagai aplikasi web target untuk kegiatan **Tes Praktik IT Support** di **PT. IMAGO BSI** (PT. Imago Bedjo Santosa Internasional).

Halaman ini mengusung desain bertema biru korporat yang terinspirasi dari situs resmi [imagobsi.co.id](https://imagobsi.co.id/).

## Struktur Proyek

```text
.
├── index.html             # Halaman utama landing page
├── index.php              # Entry point PHP (meneruskan ke index.html)
└── assets/
    ├── css/
    │   └── styles.css     # Stylesheet tema biru IMAGO BSI & tata letak responsif
    └── js/
        └── app.js         # Interaksi navbar, animasi canvas hero, dan efek visual
```

## Ringkasan Fitur

- **Tema Biru Korporat IMAGO BSI** — Menggunakan palet biru (`#072e67`, `#1b5caa`, `#3d7fc4`) dengan tipografi `Sora` dan `Inter`.
- **Responsif & Ringan** — Tidak memerlukan build step atau dependency eksternal; langsung siap ditayangkan oleh web server.
- **Dukungan HTML & PHP Entry Point** — Menyediakan `index.html` serta `index.php` agar kompatibel dengan konfigurasi web server statis maupun PHP.

## Cara Menjalankan

1. **Preview Lokal (Statis):**  
   Buka file `index.html` langsung di browser, atau jalankan web server lokal.
2. **Deployment Web Server:**  
   Clone repository ini ke direktori web root pada server, lalu arahkan konfigurasi web server ke folder proyek ini.

## Tentang PT. IMAGO BSI

**PT. Imago Bedjo Santosa Internasional** adalah partner teknologi untuk pengembangan aplikasi custom, integrasi sistem & AI, serta keamanan dan pengelolaan jaringan & cloud.

- Website: [https://imagobsi.co.id/](https://imagobsi.co.id/)
- Email: `info@imagobsi.co.id`
