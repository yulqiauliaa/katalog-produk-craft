# Aulia Craft Studio — Katalog Produk Handmade

Aplikasi katalog produk handmade yang dibuat dengan React, TypeScript, dan Vite. Katalog menyediakan data contoh produk craft dan fitur untuk mencari, memfilter, serta mengelola produk selama sesi aplikasi berjalan.

## Fitur

- Melihat katalog dan ringkasan jumlah produk, stok, serta kategori.
- Mencari produk berdasarkan nama, deskripsi, tag, atau kategori.
- Memfilter produk berdasarkan kategori dan status stok.
- Menambahkan produk dengan kategori baru atau yang sudah tersedia.
- Mengubah status stok dan menghapus produk, dengan opsi membatalkan penghapusan.

> Data produk hanya disimpan di memori browser. Perubahan yang dibuat akan kembali ke data awal setelah halaman dimuat ulang.

## Teknologi

- React 19
- TypeScript
- Vite 6
- CSS

## Menjalankan secara lokal

Pastikan Node.js 20 atau lebih baru dan npm sudah terpasang.

```bash
git clone https://github.com/yulqiauliaa/katalog-produk-craft.git
cd katalog-produk-craft
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal.

## Perintah yang tersedia

```bash
npm run dev      # Menjalankan server pengembangan
npm run build    # Memeriksa TypeScript dan membuat build produksi di dist/
npm run preview  # Meninjau build produksi secara lokal
npm run lint     # Menjalankan ESLint
```

## Deploy ke GitHub Pages

Repository ini sudah dikonfigurasi untuk deploy otomatis melalui GitHub Actions:

1. Push perubahan ke branch `main`.
2. Di GitHub, buka **Settings → Pages**.
3. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
4. Pantau proses deploy di tab **Actions**.

Setelah workflow berhasil, situs tersedia di:

<https://yulqiauliaa.github.io/katalog-produk-craft/>

Konfigurasi Vite menggunakan base path `/katalog-produk-craft/`, sesuai nama repository GitHub Pages.
