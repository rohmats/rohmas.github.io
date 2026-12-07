# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- [Inferred from repository] Pembaca teknis berbahasa Indonesia (recruiter, sesama engineer, dan kolaborator) yang meninjau portofolio Data Science, Machine Learning, MLOps, dan perangkat bantu web milik Rohmat S (`@rohmats`).

## Product Purpose

- [Inferred from repository] Menampilkan proyek pilihan dan indeks repositori publik GitHub (`github.com/rohmats`) dalam satu halaman statis yang ringan, cepat dibuka, dan langsung terhubung ke kode sumber.

## Positioning

- [Inferred from repository] Halaman personal statis tanpa pelacak dan tanpa aset pihak ketiga yang memblokir muatan, berfokus pada bukti proyek nyata di GitHub dengan dukungan filter bahasa, pencarian, dan salinan data cadangan lokal jika GitHub API tidak tersedia.

## Operating Context

- [Inferred from repository] Dihosting di GitHub Pages (`rohmats.github.io`) dengan arsitektur statis (`index.html`, `styles.css`, `app.js`).
- Mengambil daftar repositori terbaru langsung dari `https://api.github.com/users/rohmats/repos` dengan `FALLBACK_REPOS` lokal di `app.js` saat API gagal atau dibatasi.

## Capabilities and Constraints

- Bahasa utama antarmuka dan konten adalah bahasa Indonesia (`lang="id"`).
- Mendukung tema gelap dan terang (`data-theme="dark"` / `"light"`) yang tersimpan di `localStorage`.
- Menampilkan proyek pilihan, indeks repositori interaktif (filter bahasa, pencarian, muat ulang dari GitHub API, empty/loading/error state), dan ringkasan fokus teknis.
- [Undecided] Penambahan halaman/artikel terpisah atau proyek baru di luar daftar saat ini belum ditetapkan.

## Brand Commitments

- Nama pemilik: Rohmat S (`@rohmats`).
- Tanpa pelacak (no analytics/trackers) dan tetap berfungsi tanpa ketergantungan framework/build step.

## Evidence on Hand

- `index.html`: daftar proyek pilihan (`sitrep-osint`, `antam-gold-price`, `mlops-project-customer-churn`, `sqlmesh-lhkpn`) dan tautan langsung ke repositori GitHub.
- `app.js`: daftar cadangan `FALLBACK_REPOS` untuk 11 repositori publik serta integrasi langsung ke GitHub REST API.
- Tidak ada testimoni pelanggan, metrik trafik, atau klaim sertifikasi; jangan membuat data fiktif.

## Product Principles

- Utamakan kejelasan fungsi dan bukti nyata di repositori dibanding hiasan generik.
- Pertahankan ketahanan saat offline atau saat GitHub API gagal melalui fallback lokal dan state yang jelas.
- Jaga kesederhanaan statis (HTML, CSS, JS murni) tanpa pelacak.

## Accessibility & Inclusion

- Memenuhi standar kontras WCAG AA (`4.5:1` teks normal, `3:1` teks besar & batas kontrol non-teks).
- Navigasi keyboard penuh (`Tab`, `Enter`, `Space`, `Escape` untuk menu seluler, panah kiri/kanan pada tab filter) dan dukungan `prefers-reduced-motion`.
