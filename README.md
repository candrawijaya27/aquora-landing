# Aquora Parfum Landing Page

Landing page responsif untuk Aquora Parfum yang menampilkan katalog parfum, piramida aroma, kuis pencarian varian, paket pembelian, ulasan, serta tautan ke TikTok Shop dan WhatsApp.

## Teknologi

- Vite 4
- Vanilla JavaScript
- Tailwind CSS 3
- PostCSS & Autoprefixer
- Lucide Icons
- Docker & Nginx

## Fitur

- Katalog lima varian parfum
- Detail top, middle, dan base notes untuk setiap produk
- Kuis singkat untuk membantu memilih aroma
- Mode terang dan gelap
- Tampilan responsif untuk desktop dan perangkat mobile
- Promo, paket pembelian, dan ulasan pelanggan
- Integrasi WhatsApp dan TikTok Shop
- Konten produk yang dapat diperbarui melalui file JSON

## Persyaratan

- Node.js 18 atau lebih baru
- npm
- Docker dan Docker Compose (opsional, untuk deployment container)

## Menjalankan Secara Lokal

1. Masuk ke direktori project:

```bash
cd aquora-landing
```

2. Install dependencies:

```bash
npm install
```

3. Jalankan development server:

```bash
npm run dev
```

Aplikasi dapat dibuka di `http://localhost:5173`.

## Perintah yang Tersedia

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan Vite development server |
| `npm run build` | Membuat production build ke folder `dist/` |
| `npm run preview` | Meninjau hasil production build secara lokal |

## Menjalankan dengan Docker

Bangun dan jalankan aplikasi menggunakan Docker Compose:

```bash
docker compose up --build
```

Atau, jalankan dengan Docker tanpa Compose:

```bash
docker build -t aquora-landing .
docker run --rm -p 8080:80 aquora-landing
```

Buka `http://localhost:8080`.

Untuk menghentikan Compose:

```bash
docker compose down
```

## Struktur Project

```text
aquora-landing/
├── public/
│   ├── data/
│   │   └── content.json
│   └── *.png
├── src/
│   ├── main.js
│   └── style.css
├── Dockerfile
├── docker-compose.yml
├── index.html
├── package.json
├── postcss.config.cjs
├── tailwind.config.cjs
└── vite.config.js
```

## Mengubah Konten

Konten utama disimpan di `public/data/content.json`. File tersebut berisi:

- Banner promo
- Nomor WhatsApp
- Tautan TikTok dan Instagram
- Daftar produk beserta harga, gambar, deskripsi, dan aroma
- Data ulasan pelanggan

Setelah mengubah file JSON, muat ulang halaman untuk melihat hasilnya.

Gambar produk disimpan di folder `public/` dan dapat diubah dengan memperbarui nilai `image` pada data produk.

## Build untuk Production

```bash
npm run build
```

Hasil build akan tersedia pada folder `dist/`. Folder tersebut dapat dipublikasikan ke hosting statis seperti Nginx, Netlify, Vercel, atau hosting web lainnya.
