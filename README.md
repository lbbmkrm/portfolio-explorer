# Interactive API Explorer Portfolio

Portofolio personal Labib Makarim dengan antarmuka bergaya API Explorer. Pengunjung dapat menelusuri profil, skills, proyek, pengalaman, pendidikan, dan sertifikasi melalui endpoint simulasi.

Aplikasi ini adalah frontend statis. Data disimpan dalam modul TypeScript dan response dibuat secara lokal; tidak ada backend, database, atau API eksternal.

## Fitur

- Memilih endpoint melalui sidebar atau tab, dengan navigasi yang disinkronkan ke hash URL.
- Menampilkan hasil dalam tampilan Preview atau JSON.
- Menyimulasikan status sukses `200` dan endpoint tidak ditemukan `404`.
- Menyalin response JSON.
- Menampilkan profil, kontak, proyek, skills, pengalaman, pendidikan, dan sertifikasi.
- Menyediakan layout desktop dan drawer navigasi mobile.

## Tech Stack

- React 19 dan TypeScript
- Vite
- Tailwind CSS 4
- Inter dan JetBrains Mono melalui Fontsource
- ESLint dan Prettier

State UI dikelola dengan React Hooks. Styling global dan token tema berada di `src/index.css`. Tidak ada router eksternal atau konfigurasi environment yang diperlukan.

## Cara Kerja API Explorer

Endpoint berikut merupakan simulasi lokal, bukan API HTTP yang dapat dipanggil dari luar aplikasi:

| Method | Path | Isi |
| --- | --- | --- |
| `GET` | `/api/v1/profile` | Profil dan tautan kontak |
| `GET` | `/api/v1/skills` | Daftar keterampilan |
| `GET` | `/api/v1/projects` | Proyek portofolio |
| `GET` | `/api/v1/experience` | Pengalaman dan proyek terkait |
| `GET` | `/api/v1/education` | Pendidikan |
| `GET` | `/api/v1/certifications` | Sertifikasi |
| `GET` | `/api/v1/unknown` | Contoh response endpoint tidak ditemukan |

Pemilihan endpoint menggunakan hash, contohnya `#/profile`; path yang ditampilkan pada request bar menggunakan prefix `/api/v1`. Fungsi `request()` di `src/lib/portfolio-api.ts` mencocokkan route dengan data lokal dan mengembalikan response berbentuk:

```json
{
  "status": 200,
  "message": "Profile retrieved successfully",
  "data": {}
}
```

Tombol Send mengulang simulasi request dan menampilkan jeda singkat. Response ditampilkan oleh Preview khusus endpoint atau sebagai JSON. Endpoint yang tidak dikenal menghasilkan status `404` dengan `data: null`.

## Struktur Kode

```text
src/
├── components/
│   ├── explorer/   # Sidebar endpoint, request bar, status, dan renderer response
│   ├── preview/    # Tampilan Preview per jenis data
│   ├── shell/      # Header, tab, status bar, dan drawer mobile
│   └── ui/         # Komponen antarmuka yang digunakan ulang
├── data/           # Data profil, skills, proyek, pengalaman, pendidikan, sertifikasi
├── hooks/          # State tab dan sinkronisasi hash URL
├── lib/            # Simulasi API, route, tab, dan utilitas
├── types/          # Tipe data portofolio dan response API
├── App.tsx         # Komposisi antarmuka utama
├── main.tsx        # Bootstrap React
└── index.css       # Tema dan gaya global
```

Konten diperbarui melalui modul di `src/data/`. Bentuk data didefinisikan di `src/types/portfolio.ts`, sedangkan daftar endpoint dan handler simulasi berada di `src/data/endpoints.ts` dan `src/lib/portfolio-api.ts`.

## Menjalankan Secara Lokal

Prasyarat: Node.js yang kompatibel dengan versi Vite pada `package.json`.

```bash
npm install
npm run dev
```

Perintah lain yang tersedia:

```bash
npm run build        # Pemeriksaan TypeScript dan build produksi ke dist/
npm run preview      # Menjalankan preview dari hasil build
npm run lint         # Menjalankan ESLint
npm run format:check # Memeriksa format dengan Prettier
```

## Build dan Deployment

`npm run build` menghasilkan situs statis di `dist/`, yang dapat dipublikasikan pada layanan hosting statis. Tidak diperlukan server aplikasi atau database. Pastikan host menyajikan `index.html` sebagai entry point; navigasi endpoint aplikasi menggunakan hash URL.
