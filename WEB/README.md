# VELZXD — Website Katalog Digital (Next.js + Vercel)

Website resmi **VELZXD** dibangun menggunakan **Next.js (App Router + TypeScript + Tailwind CSS)** dengan desain terstruktur bernuansa **Hitam, Putih, dan Abu-abu (Monochrome)** — 100% native untuk deployment di **Vercel**.

## Fitur Utama
1. **Animasi Preloader Video (`public/videos/intro.mp4`)**:
   - Tampilan boot screen bergaya monochrome lengkap dengan frame sudut presisi, tombol **Audio On/Off**, tombol **Masuk**, progress bar `00%–100%`, dan transisi tirai (*split curtain*) menuju halaman Home.
   - Durasi video dipotong otomatis sebelum detik `10.2` agar tidak pernah menampilkan outro iklan.
   - Dilengkapi tombol **Putar Ulang Intro** pada navbar dan footer.
2. **Produk 1 — Optimizer**:
   - **Optimizer APK** (spesifikasi lengkap & tombol order).
   - **Lisensi Login** (Mingguan 7 Hari, Bulanan 30 Hari, Permanent / Lifetime).
   - **Order Modal Otomatis**: langsung membuat format pesan pemesanan ke WhatsApp Utama atau Cadangan VELZXD.
3. **Produk 2 — Akun Game (Grup WA & Saluran Official)**:
   - Akses langsung + tombol salin link untuk **Link Group WhatsApp** dan **Saluran Official WhatsApp**.
4. **Hubungi Owner / Developer (`VELZXD`)**:
   - Profil emblem geometris monogram custom (bukan ikon AI generik) + ikon resmi lengkap:
     - **TikTok**: `@emu_velz`
     - **Instagram**: `@fidz_alq`
     - **WhatsApp Utama**: `082324634848`
     - **WhatsApp Cadangan**: `08888268989`

## Struktur Project Next.js
```
WEB/
├── package.json
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── vercel.json
├── public/
│   └── videos/
│       └── intro.mp4
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── AkunGameSection.tsx
    │   ├── BrandIcons.tsx
    │   ├── FaqSection.tsx
    │   ├── Footer.tsx
    │   ├── HeroSection.tsx
    │   ├── IntroPreloader.tsx
    │   ├── Navbar.tsx
    │   ├── OrderModal.tsx
    │   ├── OwnerSection.tsx
    │   ├── StorefrontClient.tsx
    │   └── Toast.tsx
    └── data/
        └── catalog.ts
```

## Cara Deploy ke Vercel
1. **Push ke GitHub**:
   - Upload/push seluruh folder `WEB` ini ke repository GitHub Anda.
2. **Import di Vercel**:
   - Buka [vercel.com](https://vercel.com) → **Add New → Project** → pilih repository Anda.
   - Vercel akan otomatis mendeteksi **Next.js** (tanpa perlu setting manual).
   - Klik **Deploy** dan website langsung live!
3. **Menjalankan Secara Lokal** (jika Node.js terpasang):
   ```bash
   npm install
   npm run dev
   ```
