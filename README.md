# Inkscod Works (`works.inkscod.com`)

Portfolio pengembangan aplikasi & sistem custom **Inkscod Solution Group** (CV. Inkscod Grup Solution), dibangun dengan **Astro (Static Site)** dan mendukung **Bilingual (ID & EN)**.

## Proyek yang Ditampilkan
1. **InksLab v2.0 PRO** — Native Rust + Win32 LAN Computer Lab Monitoring & Control
2. **Healthy Food RS Tiara Bekasi** (`food.tiarabekasi.com`) — Pemesanan Makanan Sehat & Nutrisi Pasien Rawat Inap
3. **KG2School** (`school.smkkg2.sch.id`) — Sistem Informasi Akademik & Monitoring Kehadiran Sekolah
4. **Portal Resmi RS Tiara Bekasi** (`tiarabekasi.com`) — Layanan Rumah Sakit, Jadwal Dokter & Janji Temu 24 Jam
5. **KG2 Esports Hub & Broadcast Studio** — Portal Multi-Game 7 Divisi & OBS 1080p Broadcast Studio
6. **InkSight** (`insight.inkscod.com`) — Studio Analitik, Riset Kreator, CRM & Manajemen Kampanye KOL TikTok & Instagram

## Perintah Pengembangan
```bash
npm install
npm run dev      # Preview lokal di http://localhost:4321
npm run build    # Build statis ke folder dist/
npm run preview  # Preview hasil build dist/
```

## Cara Menambah Proyek Baru
1. Buka `src/data/projects.ts`.
2. Tambahkan objek proyek baru ke array `PROJECTS` (isi versi `id` & `en`).
3. Jika memiliki screenshot asli, simpan di `public/images/projects/` lalu isi properti `coverImage` dan/atau `gallery`.
4. Jalankan `npm run build` — halaman `/work/<slug>/` dan `/en/work/<slug>/` otomatis dibuat.

## Deploy ke Hostinger (`works.inkscod.com`)
1. Jalankan `npm run build`.
2. Buat subdomain `works.inkscod.com` di Hostinger hPanel.
3. Upload seluruh isi folder `dist/` ke root directory subdomain `works.inkscod.com` (atau hubungkan via Git Deployment Hostinger).
