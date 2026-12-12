# Nona Rangkai --- Website Design Specification

> Dokumen ini menjadi acuan desain, pengalaman pengguna, struktur
> konten, dan implementasi website Nona Rangkai. Gunakan sebagai
> `design.md` di root project dan jadikan sumber kebenaran selama proses
> development.

## 1. Project Overview

**Brand:** Nona Rangkai\
**Website type:** Company profile + flower arrangement catalog +
portfolio showcase\
**Primary goal:** Memperkenalkan Nona Rangkai secara profesional,
menampilkan katalog rangkaian bunga, membangun kepercayaan melalui
portfolio dan daftar klien, lalu mengarahkan calon pelanggan untuk
bertanya atau memesan melalui WhatsApp.

### Target audience

-   Individu yang mencari buket atau rangkaian bunga untuk hadiah,
    wisuda, ulang tahun, anniversary, dan momen spesial.
-   Perusahaan atau organisasi yang membutuhkan rangkaian bunga untuk
    acara, pembukaan, ucapan, dekorasi, atau kebutuhan korporat.
-   Event organizer, wedding organizer, dan pihak yang membutuhkan
    vendor florist.

### Primary conversion

Klik tombol **Konsultasi / Pesan via WhatsApp**.

### Secondary conversions

-   Melihat detail produk.
-   Melihat portfolio project.
-   Melihat klien yang pernah bekerja sama dengan Nona Rangkai.
-   Menghubungi melalui informasi kontak yang tersedia.

## 2. Brand Direction & Visual Identity

### Brand personality

-   Elegant
-   Warm
-   Feminine, tetapi tidak terlalu manis
-   Modern
-   Personal dan thoughtful
-   Premium, namun tetap approachable

### Art direction

Bangun tampilan editorial florist yang terasa seperti brand boutique
flower studio. Gunakan whitespace yang cukup, fotografi bunga berukuran
besar, tipografi elegan, komposisi asimetris yang terkontrol, dan detail
visual yang halus.

Hindari tampilan template toko online generik, dekorasi berlebihan,
gradient mencolok, terlalu banyak rounded card, ikon dekoratif yang
tidak diperlukan, serta animasi yang mengganggu.

### Suggested color tokens

  Token                Value       Usage
  -------------------- ----------- -------------------------------------------
  Background           `#FAF8F5`   Warm off-white untuk background utama
  Surface              `#FFFFFF`   Panel dan area konten
  Primary              `#7B3F4A`   Deep muted rose untuk CTA dan aksen utama
  Primary foreground   `#FFFFFF`   Teks di atas primary
  Secondary            `#E9DDD8`   Blush beige untuk section alternatif
  Accent               `#A7A58A`   Muted sage sebagai aksen sekunder
  Text                 `#292522`   Teks utama
  Muted text           `#77716D`   Deskripsi dan metadata
  Border               `#E8E1DC`   Border tipis

Warna merupakan starting point. Jadikan token terpusat agar mudah
disesuaikan setelah logo dan brand guideline final tersedia.

### Typography

-   **Display / heading:** `Playfair Display` atau `Cormorant Garamond`.
-   **Body / UI:** `DM Sans` atau `Inter`.
-   Gunakan heading serif untuk karakter editorial dan sans-serif untuk
    keterbacaan UI.
-   Hindari terlalu banyak variasi font weight dan ukuran.

### Photography direction

-   Prioritaskan foto asli produk dan project Nona Rangkai.
-   Foto harus tajam, pencahayaan natural atau soft studio lighting,
    warna bunga akurat, dan komposisi bersih.
-   Gunakan crop yang konsisten dan rasio gambar yang direncanakan.
-   Jangan membuat gambar produk palsu dengan AI seolah-olah merupakan
    produk asli Nona Rangkai.
-   Jika foto asli belum tersedia, gunakan placeholder yang jelas
    ditandai untuk diganti, bukan mengarang nama produk, klien, atau
    project.

## 3. Information Architecture

### Main navigation

1.  Home
2.  Katalog
3.  Portfolio
4.  Client
5.  Tentang Kami
6.  Kontak

Header desktop: - Logo Nona Rangkai di kiri. - Navigasi di tengah atau
kanan. - CTA WhatsApp di sisi kanan. - Sticky header boleh digunakan,
tetapi tetap ringan dan tidak terlalu tinggi.

Mobile: - Logo dan menu trigger. - Navigasi dalam sheet/drawer dari
shadcn/ui. - CTA WhatsApp mudah ditemukan.

### Routes

  Route                 Purpose
  --------------------- -----------------------------------------
  `/`                   Homepage dan ringkasan brand
  `/katalog`            Semua produk dengan kategori dan filter
  `/katalog/[slug]`     Detail produk
  `/portfolio`          Daftar project/portfolio
  `/portfolio/[slug]`   Detail project
  `/client`             Daftar logo/nama klien
  `/tentang-kami`       Cerita dan profil Nona Rangkai
  `/kontak`             Informasi kontak dan CTA

Jika konten masih sedikit, halaman Client dapat ditampilkan sebagai
section di homepage terlebih dahulu, tetapi route khusus tetap
disiapkan.

## 4. Page Requirements

### 4.1 Homepage

Urutan section yang disarankan:

1.  **Hero**
    -   Headline yang emosional namun jelas, contoh: "Merangkai Bunga,
        Mengabadikan Cerita."
    -   Supporting copy singkat tentang layanan Nona Rangkai.
    -   Primary CTA: "Lihat Katalog".
    -   Secondary CTA: "Konsultasi via WhatsApp".
    -   Satu foto hero yang kuat, atau komposisi editorial dengan satu
        foto utama dan satu foto pendukung.
2.  **Brand introduction**
    -   Penjelasan singkat tentang Nona Rangkai, pendekatan, dan
        kualitas pengerjaan.
3.  **Featured categories**
    -   Kategori seperti Hand Bouquet, Flower Box, Standing Flower,
        Table Arrangement, Hampers, dan kategori lain sesuai katalog
        aktual.
    -   Jangan tampilkan kategori yang belum dikonfirmasi.
4.  **Featured products**
    -   4--8 produk pilihan.
    -   Setiap item memiliki foto, nama, kategori, deskripsi singkat,
        dan tombol lihat detail.
5.  **Why Nona Rangkai**
    -   3 poin pembeda yang benar-benar dapat dibuktikan, misalnya
        personal arrangement, perhatian pada detail, atau konsultasi
        kebutuhan.
6.  **Selected portfolio**
    -   3--6 project pilihan dengan foto, nama project, jenis acara, dan
        tahun jika tersedia.
7.  **Client / trusted by**
    -   Logo atau nama klien yang sudah mendapat izin untuk ditampilkan.
8.  **Testimonial**
    -   Hanya tampilkan testimoni asli dengan izin. Jika belum tersedia,
        jangan membuat testimoni fiktif.
9.  **CTA banner**
    -   Ajak pengunjung konsultasi untuk kebutuhan personal maupun
        korporat.
10. **Footer**

-   Logo, ringkasan brand, navigasi, kontak, social links, dan
    copyright.

### 4.2 Catalog page --- `/katalog`

-   Page heading dan deskripsi singkat.
-   Category filter.
-   Search produk berdasarkan nama.
-   Sorting sederhana bila dibutuhkan.
-   Responsive product grid.
-   Product card menampilkan:
    -   Foto.
    -   Nama produk.
    -   Kategori.
    -   Deskripsi singkat.
    -   Harga hanya jika data harga memang tersedia dan telah disetujui
        untuk publikasi.
    -   CTA "Lihat Detail".
-   Empty state yang informatif jika tidak ada produk sesuai filter.
-   Jangan menampilkan stok atau status ketersediaan real-time kecuali
    sistem memang mendukungnya.

### 4.3 Product detail --- `/katalog/[slug]`

-   Foto utama dan galeri foto.
-   Nama produk.
-   Kategori.
-   Deskripsi dan detail rangkaian.
-   Pilihan ukuran/warna hanya jika benar-benar tersedia.
-   Harga atau label "Hubungi kami untuk penawaran" sesuai kebijakan
    bisnis.
-   CTA WhatsApp dengan pesan otomatis yang menyebut nama produk.
-   Produk terkait.
-   Breadcrumb.

Contoh pesan WhatsApp:
`Halo Nona Rangkai, saya tertarik dengan [Nama Produk]. Boleh minta informasi lebih lanjut?`

### 4.4 Portfolio --- `/portfolio`

-   Intro singkat mengenai pengalaman dan hasil karya.
-   Filter berdasarkan kategori project jika jumlah data mencukupi.
-   Grid foto project.
-   Metadata: nama project, jenis kebutuhan/acara, klien (jika boleh
    dipublikasikan), dan tahun.
-   Portfolio harus menampilkan pekerjaan nyata, bukan katalog produk
    yang diberi label project.

### 4.5 Portfolio detail --- `/portfolio/[slug]`

-   Cover image.
-   Nama project dan ringkasan brief.
-   Galeri hasil pekerjaan.
-   Jenis layanan atau rangkaian yang dibuat.
-   Klien dan tahun jika tersedia.
-   CTA untuk kebutuhan project serupa.

### 4.6 Client --- `/client`

-   Intro yang menjelaskan bahwa halaman ini menampilkan sebagian
    klien/partner Nona Rangkai.
-   Logo disajikan dalam grid yang rapi dan konsisten.
-   Gunakan file logo resmi dengan rasio yang benar; jangan mengubah
    bentuk atau warna logo.
-   Jangan menambahkan nama atau logo perusahaan tanpa konfirmasi dan
    izin publikasi.

### 4.7 About --- `/tentang-kami`

-   Cerita singkat Nona Rangkai.
-   Filosofi merangkai bunga.
-   Nilai dan cara kerja.
-   Foto studio/tim jika tersedia.
-   CTA konsultasi.

### 4.8 Contact --- `/kontak`

-   WhatsApp sebagai kanal utama.
-   Instagram dan kanal lain jika tersedia.
-   Alamat atau area layanan hanya jika sudah dikonfirmasi.
-   Jam operasional hanya jika datanya tersedia.
-   Form kontak opsional; jangan membuat form yang tidak terhubung ke
    backend atau email.

## 5. UX & Interaction Principles

-   Website harus mobile-first dan nyaman digunakan pada layar kecil.
-   Navigasi utama harus mudah dipahami.
-   CTA WhatsApp konsisten, tetapi tidak boleh menutupi konten atau
    mengganggu.
-   Gunakan hover state yang halus pada card, link, dan button.
-   Gunakan animasi seperlunya: subtle fade/translate saat section masuk
    viewport jika performa tetap baik.
-   Hormati `prefers-reduced-motion`.
-   Gunakan skeleton hanya ketika memang ada loading asynchronous.
-   Semua tombol dan link harus memiliki aksi nyata. Jangan membuat
    elemen yang tampak interaktif tetapi tidak berfungsi.
-   Filter katalog harus benar-benar memfilter data.
-   Search harus bekerja pada data katalog.
-   Mobile navigation harus dapat dibuka dan ditutup dengan keyboard
    maupun touch.

## 6. Technical Stack & Architecture

### Required stack

-   Next.js dengan App Router.
-   TypeScript.
-   Tailwind CSS.
-   shadcn/ui untuk komponen UI dasar.
-   Lucide React untuk ikon jika dibutuhkan.
-   Gunakan Server Components secara default.
-   Gunakan Client Components hanya untuk interaksi yang memerlukan
    state/event browser.
-   Gunakan `next/image` untuk optimasi gambar.
-   Gunakan `next/font` untuk font.
-   Gunakan ESLint dan formatter yang sudah disiapkan project.

### Suggested structure

``` text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    katalog/
      page.tsx
      [slug]/
        page.tsx
    portfolio/
      page.tsx
      [slug]/
        page.tsx
    client/
      page.tsx
    tentang-kami/
      page.tsx
    kontak/
      page.tsx
  components/
    layout/
      site-header.tsx
      site-footer.tsx
      mobile-nav.tsx
    home/
      hero-section.tsx
      featured-categories.tsx
      featured-products.tsx
      portfolio-preview.tsx
      client-strip.tsx
      cta-section.tsx
    catalog/
      product-card.tsx
      product-grid.tsx
      catalog-filters.tsx
    portfolio/
      portfolio-card.tsx
      portfolio-grid.tsx
    shared/
      section-heading.tsx
      whatsapp-cta.tsx
      breadcrumb.tsx
  data/
    products.ts
    portfolio.ts
    clients.ts
    site.ts
  lib/
    utils.ts
    whatsapp.ts
  types/
    index.ts
  public/
    images/
      products/
      portfolio/
      clients/
      brand/
```

Struktur boleh disesuaikan dengan versi Next.js dan konfigurasi project
yang benar-benar terpasang. Jangan memindahkan atau merombak struktur
existing tanpa alasan.

### Content data model

Buat data terpusat agar katalog dan portfolio mudah diperbarui.

**Product** - `id` - `slug` - `name` - `category` - `shortDescription` -
`description` - `images` - `price` (optional) - `featured` -
`specifications` (optional) - `published`

**PortfolioProject** - `id` - `slug` - `title` - `category` -
`clientName` (optional) - `year` (optional) - `summary` -
`description` - `coverImage` - `gallery` - `featured` - `published`

**Client** - `id` - `name` - `logo` - `website` (optional) - `published`

Gunakan TypeScript types untuk seluruh model. Data awal boleh berupa
mock data yang diberi label jelas dan mudah diganti. Jangan menyajikan
mock data sebagai fakta bisnis.

### WhatsApp utility

Buat helper untuk menghasilkan URL WhatsApp dengan nomor yang
dikonfigurasi dari satu tempat. Nomor harus berupa environment/config
value yang disediakan pemilik website; jangan mengarang nomor.

Contoh pola: `https://wa.me/[PHONE_NUMBER]?text=[ENCODED_MESSAGE]`

Jika nomor belum tersedia, tampilkan placeholder konfigurasi dan tandai
sebagai TODO, bukan link palsu.

## 7. shadcn/ui Component Guidance

Gunakan shadcn/ui secara selektif, bukan memaksakan semua elemen menjadi
card.

Komponen yang mungkin relevan: - `Button` --- CTA dan navigasi aksi. -
`Sheet` --- mobile navigation. - `NavigationMenu` --- desktop navigation
bila sesuai. - `Card` --- product/portfolio card jika layout
membutuhkannya. - `Badge` --- kategori atau metadata. - `Input` ---
pencarian katalog. - `Select` --- sorting/filter bila dibutuhkan. -
`Accordion` --- FAQ jika kontennya tersedia. - `Separator` --- pemisah
konten. - `Breadcrumb` --- navigasi halaman detail. - `Skeleton` ---
loading state asynchronous. - `Dialog` --- modal galeri/detail bila
dibutuhkan.

Jangan memasang seluruh komponen sekaligus. Periksa komponen yang sudah
ada dan install hanya yang benar-benar dipakai. Sesuaikan styling shadcn
dengan design tokens Nona Rangkai.

## 8. Responsive Behavior

### Mobile

-   Satu kolom atau dua kolom product grid sesuai lebar layar.
-   Foto tetap menjadi fokus utama.
-   Filter katalog dapat diringkas dalam sheet atau area filter yang
    ringkas.
-   Typography tidak boleh terlalu besar hingga memakan seluruh
    viewport.
-   Tombol CTA mudah disentuh.
-   Hindari horizontal overflow.

### Tablet

-   Dua atau tiga kolom grid sesuai ruang.
-   Jaga whitespace dan hirarki heading.

### Desktop

-   Maksimalkan komposisi editorial dan whitespace.
-   Product grid 3--4 kolom sesuai lebar container.
-   Batasi lebar paragraf agar nyaman dibaca.
-   Gunakan container konsisten, misalnya `max-w-7xl`.

## 9. SEO & Metadata

-   Set metadata unik untuk setiap route.
-   Homepage title contoh:
    `Nona Rangkai | Flower Arrangement & Florist`.
-   Deskripsi harus menjelaskan layanan sebenarnya dan area layanan yang
    telah dikonfirmasi.
-   Gunakan semantic HTML: `header`, `nav`, `main`, `section`,
    `article`, `footer`.
-   Satu H1 utama per halaman.
-   Alt text deskriptif untuk foto produk dan portfolio.
-   Buat sitemap dan robots configuration.
-   Gunakan canonical URL setelah domain final tersedia.
-   Open Graph image dan metadata social.
-   Tambahkan structured data hanya jika informasi bisnis yang
    dibutuhkan sudah valid.
-   Jangan menjejalkan keyword atau membuat klaim lokasi/layanan yang
    belum terverifikasi.

## 10. Accessibility

-   Kontras warna teks dan background harus memadai.
-   Semua input memiliki label.
-   Semua gambar informatif memiliki alt text.
-   Tombol memiliki accessible name yang jelas.
-   Navigasi dapat digunakan dengan keyboard.
-   Focus state terlihat.
-   Jangan mengandalkan warna saja untuk menyampaikan status.
-   Pastikan dialog/sheet memiliki perilaku aksesibel sesuai komponen
    shadcn.

## 11. Performance

-   Gunakan `next/image` dengan ukuran dan aspect ratio yang tepat.
-   Hindari memuat semua gambar resolusi besar sekaligus.
-   Lazy-load gambar di luar viewport.
-   Minimalkan Client Components dan dependency tambahan.
-   Hindari animasi berat dan video autoplay.
-   Periksa layout shift pada gambar dengan menentukan dimensi/aspect
    ratio.
-   Targetkan pengalaman cepat pada koneksi mobile.

## 12. Content & Asset Checklist

Sebelum launch, pemilik website perlu menyediakan: - Logo Nona Rangkai
(SVG/PNG). - Brand color/font final jika sudah ada. - Nomor WhatsApp
resmi. - Link Instagram dan social media. - Foto produk asli beserta
nama dan kategori. - Deskripsi produk dan harga (jika akan
ditampilkan). - Foto portfolio dan detail project. - Daftar klien
beserta logo dan izin publikasi. - Profil/cerita singkat perusahaan. -
Alamat, area layanan, dan jam operasional jika ingin ditampilkan.

Jangan mengarang data yang belum diberikan. Gunakan placeholder yang
eksplisit dan kumpulkan kebutuhan konten dalam satu file data agar mudah
dilengkapi.

## 13. Definition of Done

Website dianggap siap untuk review jika: - Semua route utama dapat
dibuka dan tidak error. - Layout responsif pada mobile, tablet, dan
desktop. - Navigasi desktop dan mobile berfungsi. - Katalog dapat dicari
dan difilter. - Product detail dan portfolio detail memakai slug yang
benar. - CTA WhatsApp menghasilkan pesan yang sesuai dan nomor berasal
dari konfigurasi. - Tidak ada link, tombol, filter, atau form palsu. -
Tidak ada konten bisnis, testimoni, klien, atau portfolio fiktif yang
disajikan sebagai fakta. - Metadata, alt text, dan semantic structure
tersedia. - Tidak ada error TypeScript, lint, atau build. - Tidak ada
horizontal overflow atau broken image. - Semua TODO dan placeholder yang
belum diisi dicatat secara jelas.

------------------------------------------------------------------------

# Master Prompt --- Build Website Nona Rangkai

Salin prompt berikut ke coding agent setelah `design.md` diletakkan di
root project.

## Prompt

Kamu bertindak sebagai Senior Frontend Engineer, UI/UX Designer, dan
Design Systems Engineer. Bangun website production-quality untuk brand
**Nona Rangkai**, sebuah bisnis florist/flower arrangement.

### Referensi utama

Baca dan ikuti seluruh spesifikasi di `design.md` sebelum menulis kode.
Dokumen tersebut adalah sumber kebenaran untuk visual direction,
struktur halaman, konten, interaksi, dan technical requirements.

### Tech stack wajib

-   Next.js App Router.
-   TypeScript.
-   Tailwind CSS.
-   shadcn/ui.
-   Lucide React hanya untuk ikon yang memang dibutuhkan.
-   Next/Image dan Next/Font.
-   Server Components by default; Client Components hanya jika
    diperlukan.

### Cara kerja --- wajib diikuti

**Phase 1 --- Audit project** 1. Periksa struktur folder,
`package.json`, versi Next.js, Tailwind, TypeScript, dan konfigurasi
yang sudah ada. 2. Periksa apakah shadcn/ui sudah terpasang dan
bagaimana konfigurasi alias serta theme-nya. 3. Baca instruksi
repository seperti `AGENTS.md`, `README`, dan file konfigurasi relevan.
4. Jangan menghapus atau menimpa konfigurasi existing tanpa memahami
dampaknya. 5. Identifikasi komponen dan dependency yang sudah tersedia
agar tidak membuat duplikasi.

**Phase 2 --- Plan** 1. Buat rencana implementasi singkat berdasarkan
`design.md`. 2. Tentukan route, reusable components, data model, dan
kebutuhan shadcn/ui. 3. Identifikasi aset/konten yang belum tersedia. 4.
Gunakan placeholder yang eksplisit untuk aset yang belum ada. Jangan
mengarang data produk, klien, testimoni, nomor telepon, atau project.

**Phase 3 --- Design system** 1. Implementasikan CSS variables/design
tokens berdasarkan palet Nona Rangkai di `design.md`. 2. Atur typography
pairing serif + sans-serif. 3. Definisikan container, spacing scale,
radius, border, shadow, dan responsive breakpoints secara konsisten. 4.
Pastikan komponen shadcn/ui mengikuti brand, bukan tampilan default yang
tidak dimodifikasi. 5. Buat visual yang elegan, editorial, warm, dan
premium; hindari kesan template generik.

**Phase 4 --- Build** Implementasikan halaman: - `/` - `/katalog` -
`/katalog/[slug]` - `/portfolio` - `/portfolio/[slug]` - `/client` -
`/tentang-kami` - `/kontak`

Buat reusable components untuk header, footer, mobile navigation,
product card, portfolio card, section heading, breadcrumb, dan WhatsApp
CTA.

Homepage harus memiliki hero yang kuat, pengenalan brand, kategori,
featured products, alasan memilih Nona Rangkai, portfolio pilihan,
client showcase, CTA, dan footer.

Katalog harus memiliki search dan filter kategori yang benar-benar
berfungsi. Detail produk harus menampilkan galeri dan CTA WhatsApp
dengan nama produk di pesan. Portfolio harus memiliki listing dan detail
project. Client page menampilkan logo/nama klien yang datanya
disediakan.

**Phase 5 --- Anti-slop quality gate** Gunakan plugin/tool Anti-Slop
yang tersedia di environment ini sesuai dokumentasi dan workflow-nya.
Audit hasil desain dan implementasi, lalu perbaiki temuan yang relevan.

Secara visual, hindari: - Layout template yang terasa generik atau
terlalu simetris tanpa alasan. - Gradient dekoratif yang tidak punya
fungsi. - Glassmorphism yang tidak sesuai brand. - Terlalu banyak pill,
badge, border, dan rounded card. - Shadow berlebihan. - Emoji sebagai
pengganti ikon. - Ikon dekoratif yang tidak menambah informasi. -
Heading besar yang tidak proporsional. - Spacing yang tidak konsisten. -
Foto stok yang diklaim sebagai karya Nona Rangkai. - Placeholder yang
terlihat seperti konten final.

Utamakan komposisi editorial, hierarchy yang jelas, foto bunga sebagai
visual utama, whitespace, detail tipografi, dan konsistensi ant halaman.
Jangan menambahkan elemen hanya agar halaman terlihat ramai.

**Phase 6 --- Validate** Jalankan pemeriksaan yang tersedia: -
TypeScript check. - ESLint. - Production build. - Periksa seluruh
route. - Uji navigasi mobile. - Uji pencarian dan filter katalog. - Uji
CTA WhatsApp. - Periksa responsive layout dan horizontal overflow. -
Periksa console/runtime errors jika browser testing tersedia. - Periksa
broken image, alt text, dan metadata.

Perbaiki error yang ditemukan. Jangan menyatakan task selesai jika build
atau fungsi utama masih gagal.

### Aturan implementasi penting

-   Jangan mengganti stack yang diminta.
-   Jangan menambahkan backend/CMS/database sebelum memang dibutuhkan.
-   Untuk tahap awal, gunakan typed local data di folder `data/` agar
    produk, portfolio, dan klien mudah diedit.
-   Jangan membuat tombol atau form palsu.
-   Jangan hardcode nomor WhatsApp di banyak tempat.
-   Jangan menaruh seluruh aplikasi dalam satu file besar.
-   Hindari overengineering dan dependency yang tidak diperlukan.
-   Pertahankan aksesibilitas, performa, SEO, dan maintainability.
-   Jika ada informasi yang belum tersedia, lanjutkan dengan placeholder
    yang jelas dan laporkan apa yang perlu diberikan pemilik bisnis.

### Output yang diharapkan

1.  Website Nona Rangkai yang berjalan dengan seluruh route utama.
2.  Design system konsisten dengan `design.md`.
3.  Komponen reusable dan struktur kode yang maintainable.
4.  Data produk, portfolio, dan klien terpisah dari UI.
5.  README singkat berisi cara menjalankan project, struktur folder, dan
    cara mengganti konten/aset.
6.  Ringkasan file yang dibuat/diubah, hasil validasi, serta daftar
    konten/asset yang masih dibutuhkan.

Mulai dengan Phase 1: audit project dan baca `design.md`. Setelah itu
implementasikan secara bertahap. Jangan langsung menulis banyak kode
sebelum memahami kondisi repository.
