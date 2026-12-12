# Nona Rangkai

Website company profile, katalog, dan portfolio Nona Rangkai. Spesifikasi lengkap ada di [`design.md`](./design.md).

Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS 4, shadcn/ui (Base UI), `next/image`, `next/font`.

## Menjalankan

```bash
npm install
cp .env.local.example .env.local   # isi nomor WhatsApp
npm run dev                        # http://localhost:3000
npm run lint && npm run build      # validasi sebelum deploy
```

Tanpa `NEXT_PUBLIC_WHATSAPP_NUMBER`, semua tombol WhatsApp tampil nonaktif dengan keterangan, bukan link palsu.

## Struktur

```
src/app/            route: /, /katalog, /katalog/[slug], /portfolio, /portfolio/[slug], /client, /tentang-kami, /kontak
src/components/     layout/ home/ catalog/ portfolio/ shared/ ui/ (shadcn)
src/data/           products.ts, portfolio.ts, clients.ts, site.ts  <- semua konten di sini
src/lib/whatsapp.ts satu-satunya tempat membuat URL WhatsApp
src/types/          tipe Product, PortfolioProject, Client
public/images/      products/ portfolio/ journal/ clients/ brand/
```

Design token (warna, radius, font) ada di `src/app/globals.css`.

## Mengganti konten

- **Produk:** edit `src/data/products.ts`, taruh foto di `public/images/products`. Isi `price` hanya jika harga boleh dipublikasikan.
- **Portfolio:** edit `src/data/portfolio.ts`, foto di `public/images/portfolio`. Tambah `gallery`, `clientName`, `year` bila ada.
- **Klien:** tambah entri di `src/data/clients.ts` dengan logo resmi di `public/images/clients`. Section klien di homepage muncul otomatis setelah ada data.
- **Kontak:** isi `instagramUrl`, `address`, `openingHours` di `src/data/site.ts`. Field yang kosong tidak ditampilkan.

## Yang masih dibutuhkan dari pemilik

- [ ] Nomor WhatsApp resmi (`.env.local`).
- [ ] Logo Nona Rangkai (SVG/PNG). Saat ini wordmark teks di `src/components/layout/brand-mark.tsx`.
- [ ] Konfirmasi nama produk, jumlah tangkai, kategori, dan deskripsi di `products.ts` (diturunkan dari nama file dan isi foto).
- [ ] Foto produk resolusi lebih tinggi. Beberapa file hanya 200 sampai 400 px dan terlihat lembut di layar besar.
- [ ] Konfirmasi judul, ringkasan, klien, dan tahun tiap project di `portfolio.ts`.
- [ ] Harga produk, jika ingin ditampilkan.
- [ ] Daftar klien, logo resmi, dan izin publikasi. Testimoni asli beserta izin (section belum dibuat).
- [ ] Cerita pendiri, tahun berdiri, foto studio atau tim (halaman Tentang Kami).
- [ ] Instagram, alamat, area layanan, jam operasional.
- [ ] Domain final (`NEXT_PUBLIC_SITE_URL`) dan gambar Open Graph bermerek.
- [ ] Konfirmasi tiga poin pembeda di `src/components/home/why-section.tsx`.
