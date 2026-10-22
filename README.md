# Interactive API Explorer Portfolio

Portofolio personal Full-Stack Developer dengan konsep **Interactive API Explorer**. Website ini menggabungkan portofolio profesional dengan antarmuka yang terinspirasi dari developer tools, sehingga pengunjung dapat mengenal profil, keterampilan, pengalaman, dan proyek melalui tampilan yang interaktif.

Seluruh data disimpan secara statis di frontend menggunakan TypeScript. API Explorer menyimulasikan request dan response secara lokal tanpa backend, database, maupun API eksternal.

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Tujuan](#tujuan)
- [Konsep Desain](#konsep-desain)
- [Fitur Utama](#fitur-utama)
- [Teknologi](#teknologi)
- [Arsitektur Aplikasi](#arsitektur-aplikasi)
- [Struktur Halaman](#struktur-halaman)
- [Konsep API Explorer](#konsep-api-explorer)
- [Struktur Direktori](#struktur-direktori)
- [Model Data](#model-data)
- [Prinsip UI/UX](#prinsip-uiux)
- [Instalasi dan Menjalankan Proyek](#instalasi-dan-menjalankan-proyek)
- [Tahapan Pengembangan](#tahapan-pengembangan)
- [Kriteria Keberhasilan](#kriteria-keberhasilan)
- [Rencana Pengembangan](#rencana-pengembangan)
- [Lisensi](#lisensi)

## Tentang Proyek

Sebagian besar website portofolio developer menggunakan pola yang relatif serupa, seperti hero section, daftar proyek, informasi keterampilan, dan kontak.

Proyek ini menghadirkan pendekatan berbeda dengan menjadikan **API Explorer sebagai elemen interaktif utama**. Pengunjung dapat memilih endpoint, menjalankan simulasi request, dan melihat response dalam format JSON.

Walaupun menggunakan konsep visual developer tools, website tetap dirancang agar recruiter dan perusahaan teknologi dapat menemukan informasi penting dengan cepat tanpa harus berinteraksi dengan API Explorer.

Fokus utama proyek ini adalah menggabungkan presentasi profesional, desain antarmuka yang terstruktur, dan simulasi API dalam sebuah website portofolio yang responsif.

## Tujuan

1. Menampilkan identitas dan positioning sebagai Full-Stack Developer.
2. Menyajikan proyek dalam bentuk studi kasus yang menjelaskan masalah, solusi, teknologi, dan kontribusi.
3. Menunjukkan pemahaman terhadap TypeScript, pengelolaan data, REST API, dan pengembangan antarmuka.
4. Menciptakan pengalaman portofolio yang berbeda dari website developer pada umumnya.
5. Memudahkan recruiter dan calon kolaborator menemukan informasi kontak.
6. Membangun aplikasi frontend yang modular, mudah dipelihara, dan dapat di-deploy sebagai website statis.

## Konsep Desain

### Art Direction

- **Tema:** Developer Tools / API Dashboard
- **Karakter:** Profesional, teknis, minimalis, dan modern
- **Layout:** Hybrid, menggabungkan landing page profesional dan API Explorer
- **Animasi:** Halus, fungsional, dan tidak berlebihan
- **Pendekatan:** Desktop-first dengan pengalaman mobile yang tetap optimal

### Palet Warna

| Elemen       | Warna     | Penggunaan                             |
| ------------ | --------- | -------------------------------------- |
| Background   | `#101318` | Latar belakang utama                   |
| Surface      | `#191E25` | Panel, kartu, dan container            |
| Accent       | `#B7F36B` | Tombol utama, indikator, dan highlight |
| Text Primary | `#F4F6F8` | Judul dan teks utama                   |
| Text Muted   | `#A6ADB8` | Deskripsi dan metadata                 |
| Border       | `#303640` | Garis pembatas dan panel               |

### Tipografi

- **Sans-serif:** Geist Sans atau Inter untuk judul, deskripsi, dan navigasi.
- **Monospace:** Geist Mono atau JetBrains Mono untuk endpoint, kode, dan response JSON.

Pemilihan font final akan mengikuti ketersediaan font, kebutuhan performa, dan konsistensi visual.

### Prinsip Visual

- Latar gelap dengan kontras teks yang jelas.
- Aksen hijau limau digunakan secara terukur untuk menonjolkan elemen penting.
- Radius panel sekitar 8–12 px.
- Spacing menggunakan kelipatan 4 px.
- Transisi antarelemen berlangsung singkat dan tidak menghambat interaksi.
- Tampilan tetap nyaman digunakan pada desktop, tablet, dan perangkat mobile.

## Fitur Utama

### 1. Hero Section

Menampilkan identitas utama pemilik portofolio.

Konten yang direncanakan:

- Nama personal.
- Profesi: Full-Stack Developer.
- Deskripsi singkat mengenai fokus pengembangan.
- Tombol untuk melihat proyek.
- Tombol untuk menuju informasi kontak atau bagian About.

Contoh positioning awal:

> I build systems, not just interfaces.

Kalimat ini merupakan konsep awal dan dapat disesuaikan dengan pengalaman serta spesialisasi aktual.

### 2. Interactive API Explorer

Komponen utama yang membedakan website ini dari portofolio konvensional.

Fitur yang direncanakan:

- Daftar endpoint yang dapat dipilih.
- Informasi metode HTTP dan URL endpoint.
- Tombol `Send Request` untuk menjalankan simulasi.
- Panel response yang menampilkan status, pesan, dan body JSON.
- Pewarnaan sintaks JSON agar mudah dibaca.
- Penanganan endpoint yang tidak ditemukan.
- Tombol untuk menyalin response jika diperlukan.

### 3. Selected Projects

Menampilkan dua sampai tiga proyek pilihan.

Setiap proyek dapat memuat:

- Nama dan deskripsi proyek.
- Masalah yang ingin diselesaikan.
- Solusi yang dibangun.
- Teknologi yang digunakan.
- Kontribusi pribadi.
- Tantangan teknis dan keputusan desain.
- Tautan repository dan demo jika tersedia.

Proyek ditampilkan berdasarkan informasi aktual. Proyek latihan atau akademik tetap dapat digunakan sebagai studi kasus selama kontribusi dan hasilnya dijelaskan secara jujur.

### 4. About

Menjelaskan latar belakang, pendekatan dalam membangun software, minat teknis, dan tujuan profesional.

### 5. Skills

Keterampilan dikelompokkan berdasarkan kategori:

- Frontend Development.
- Backend Development.
- Database.
- Tools and Workflow.

Daftar keterampilan harus mencerminkan teknologi yang benar-benar dikuasai atau pernah digunakan.

### 6. Experience

Menampilkan pengalaman kerja, magang, organisasi, atau pengalaman pengembangan proyek yang relevan. Bagian ini disesuaikan dengan pengalaman aktual pemilik portofolio.

### 7. Contact

Menyediakan akses ke informasi kontak dan platform profesional, seperti:

- Email.
- GitHub.
- LinkedIn.
- Curriculum Vitae jika tersedia.

Tautan yang belum tersedia tidak akan ditampilkan sebagai tautan aktif.

## Teknologi

| Teknologi    | Peran                                                  |
| ------------ | ------------------------------------------------------ |
| React        | Membangun antarmuka berbasis komponen                  |
| TypeScript   | Menambahkan tipe data dan pemeriksaan statis           |
| Tailwind CSS | Mengatur styling dan responsive layout                 |
| Vite         | Development server dan proses build                    |
| React Router | Navigasi halaman jika halaman detail proyek diperlukan |
| Git          | Version control                                        |
| GitHub       | Repository dan kolaborasi kode                         |

Tidak ada backend atau database yang diperlukan untuk versi awal.

## Arsitektur Aplikasi

Aplikasi menggunakan pendekatan **frontend-only dengan data statis**.

Seluruh konten portofolio disimpan dalam modul TypeScript. Fungsi simulasi API membaca data tersebut dan menghasilkan objek response yang ditampilkan oleh komponen API Explorer.

### Alur Data

1. Data portofolio didefinisikan dalam file TypeScript.
2. Pengunjung memilih endpoint pada API Explorer.
3. Pengunjung menekan tombol `Send Request`.
4. Fungsi simulasi API mencocokkan endpoint yang dipilih.
5. Fungsi mengembalikan response berdasarkan data statis.
6. Komponen response menampilkan status, pesan, dan data dalam format JSON.

### Sumber Data

| File                       | Tanggung Jawab       |
| -------------------------- | -------------------- |
| `src/data/profile.ts`      | Informasi profil     |
| `src/data/projects.ts`     | Daftar proyek        |
| `src/data/skills.ts`       | Daftar keterampilan  |
| `src/data/experience.ts`   | Informasi pengalaman |
| `src/lib/portfolio-api.ts` | Logika simulasi API  |

### Keuntungan Pendekatan

- Tidak memerlukan server backend.
- Tidak memerlukan database.
- Tidak membutuhkan biaya hosting backend.
- Data mudah diperbarui melalui file TypeScript.
- Aplikasi dapat di-deploy sebagai website statis.
- Struktur kode lebih sederhana dan mudah dipelihara.

### Batasan

- Data tidak diperbarui secara otomatis dari server.
- Tidak tersedia dashboard administrasi konten.
- API Explorer hanya menyimulasikan request dan response.
- Endpoint tidak tersedia sebagai API publik melalui HTTP.
- Perubahan data memerlukan perubahan kode dan build atau deployment ulang.

## Struktur Halaman

### Homepage (`/`)

Homepage menjadi halaman utama portofolio dengan urutan bagian berikut:

1. **Header:** nama personal dan navigasi.
2. **Hero:** identitas, positioning, dan tombol navigasi utama.
3. **API Explorer:** simulasi request dan response.
4. **Selected Projects:** proyek pilihan.
5. **About:** latar belakang dan pendekatan pengembangan.
6. **Skills:** keterampilan berdasarkan kategori.
7. **Experience:** pengalaman relevan.
8. **Contact:** informasi kontak.
9. **Footer:** informasi penutup dan tautan tambahan.

### Detail Proyek (`/projects/:slug`)

Halaman detail proyek bersifat opsional. Jika diterapkan, halaman ini akan memuat penjelasan lebih mendalam mengenai masalah, solusi, arsitektur, teknologi, kontribusi, dan hasil proyek.

React Router dapat digunakan jika kebutuhan navigasi memerlukan beberapa halaman.

## Konsep API Explorer

API Explorer meniru pengalaman dasar menggunakan REST API, tetapi seluruh proses berlangsung di dalam frontend.

### Endpoint Simulasi

| Method | Endpoint             | Fungsi                         |
| ------ | -------------------- | ------------------------------ |
| `GET`  | `/api/v1/profile`    | Mengambil informasi profil     |
| `GET`  | `/api/v1/projects`   | Mengambil daftar proyek        |
| `GET`  | `/api/v1/skills`     | Mengambil daftar keterampilan  |
| `GET`  | `/api/v1/experience` | Mengambil informasi pengalaman |

### Contoh Response

Endpoint: `GET /api/v1/profile`

```json
{
    "status": 200,
    "message": "Profile retrieved successfully",
    "data": {
        "name": "Your Name",
        "role": "Full-Stack Developer",
        "location": "Indonesia",
        "summary": "I build systems, not just interfaces."
    }
}
```

Data tersebut hanya contoh struktur. Nilainya harus diganti dengan informasi aktual pemilik portofolio.

### Format Response

Setiap response menggunakan struktur yang konsisten:

- `status`: kode status simulasi.
- `message`: keterangan hasil operasi.
- `data`: informasi yang dikembalikan.

### Penanganan Error

Jika pengunjung memilih endpoint yang tidak tersedia, aplikasi dapat menghasilkan response simulasi seperti berikut:

```json
{
    "status": 404,
    "message": "Endpoint not found",
    "data": null
}
```

### Batasan Simulasi

Endpoint di atas bukan alamat API sungguhan. Tidak ada request HTTP yang dikirimkan dan tidak ada server yang memproses permintaan. Semua respons dibuat melalui fungsi lokal yang membaca data statis.

## Struktur Direktori

Struktur awal proyek direncanakan sebagai berikut:

```text
src/
├── app/
│   └── App.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Badge.tsx
│       └── SectionHeading.tsx
├── features/
│   └── api-explorer/
│       ├── ApiExplorer.tsx
│       ├── EndpointList.tsx
│       ├── RequestBar.tsx
│       ├── ResponsePanel.tsx
│       └── JsonViewer.tsx
├── sections/
│   ├── Hero.tsx
│   ├── Projects.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   └── Contact.tsx
├── data/
│   ├── profile.ts
│   ├── projects.ts
│   ├── skills.ts
│   └── experience.ts
├── lib/
│   └── portfolio-api.ts
├── types/
│   └── portfolio.ts
├── index.css
└── main.tsx
```

Struktur ini merupakan rancangan awal. Direktori dapat disederhanakan atau dikembangkan sesuai kebutuhan implementasi.

## Model Data

Tipe data awal yang direncanakan:

### ApiResponse

```ts
export interface ApiResponse<T> {
    status: number;
    message: string;
    data: T;
}
```

### Project

```ts
export interface Project {
    slug: string;
    title: string;
    description: string;
    technologies: string[];
    repositoryUrl?: string;
    liveUrl?: string;
}
```

### Skill

```ts
export interface Skill {
    name: string;
    category: "frontend" | "backend" | "database" | "tools";
}
```

### Profile

```ts
export interface Profile {
    name: string;
    role: string;
    location?: string;
    summary: string;
    email?: string;
    githubUrl?: string;
    linkedinUrl?: string;
}
```

Model data dapat dikembangkan sesuai kebutuhan konten. Properti opsional digunakan untuk informasi yang mungkin belum tersedia.

## Prinsip UI/UX

### Clarity First

Recruiter harus dapat memahami identitas, fokus teknis, dan proyek utama tanpa harus menggunakan API Explorer.

### Progressive Disclosure

Informasi utama ditampilkan terlebih dahulu. Detail teknis yang lebih mendalam disediakan ketika pengunjung ingin mengeksplorasi lebih jauh.

### Real Interaction

Setiap tombol dan kontrol harus memiliki fungsi yang jelas. Tombol `Send Request`, pemilihan endpoint, dan fitur salin response harus bekerja sesuai tujuannya.

### Responsive Design

Layout harus beradaptasi dengan ukuran layar:

- Desktop menggunakan panel API Explorer berdampingan.
- Tablet menyesuaikan lebar panel dan navigasi.
- Mobile menggunakan layout vertikal dengan endpoint yang dapat dipilih melalui daftar ringkas atau dropdown.

### Accessibility

- Mendukung navigasi menggunakan keyboard.
- Menyediakan indikator fokus yang terlihat.
- Menjaga kontras warna teks.
- Menggunakan elemen HTML semantik.
- Menghormati preferensi `prefers-reduced-motion`.
- Tidak mengandalkan hover sebagai satu-satunya cara berinteraksi.

### Performance

- Menghindari dependensi yang tidak diperlukan.
- Menggunakan aset visual yang efisien.
- Membatasi animasi dekoratif.
- Memisahkan data dari komponen UI.
- Menjaga komponen tetap modular.

### Honest Presentation

Informasi pengalaman, keterampilan, kontribusi, dan hasil proyek harus disampaikan secara akurat. Placeholder dan tautan contoh harus diganti sebelum website dipublikasikan.

## Instalasi dan Menjalankan Proyek

### Prasyarat

Pastikan perangkat telah memiliki:

- Node.js versi LTS yang kompatibel dengan Vite.
- npm atau package manager lain yang sesuai.
- Git, jika ingin menggunakan version control.

### 1. Clone Repository

Jika proyek sudah tersedia di GitHub:

```bash
git clone <repository-url>
cd <project-directory>
```

Ganti placeholder dengan URL repository dan nama direktori yang sebenarnya.

Jika repository belum dibuat, lewati langkah ini dan buat proyek baru menggunakan Vite.

### 2. Buat Proyek React

```bash
npm create vite@latest interactive-api-portfolio -- --template react-ts
cd interactive-api-portfolio
npm install
```

### 3. Konfigurasi Tailwind CSS

Pasang dan konfigurasi Tailwind CSS sesuai versi yang dipilih. Untuk instalasi baru, gunakan panduan resmi Tailwind CSS yang sesuai dengan integrasi Vite dan versi paket yang digunakan.

### 4. Jalankan Development Server

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan di terminal untuk melihat website.

### 5. Build untuk Produksi

```bash
npm run build
```

### 6. Preview Build

```bash
npm run preview
```

Perintah preview digunakan untuk memeriksa hasil build secara lokal sebelum deployment.

## Tahapan Pengembangan

### Tahap 1: Finalisasi Konten

- Menentukan nama dan deskripsi profesional.
- Memilih dua sampai tiga proyek utama.
- Mengumpulkan teknologi dan kontribusi setiap proyek.
- Menyiapkan informasi kontak.
- Mengganti seluruh placeholder dengan informasi aktual.

### Tahap 2: Fondasi Proyek

- Membuat proyek React menggunakan TypeScript dan Vite.
- Mengonfigurasi Tailwind CSS.
- Menyiapkan struktur direktori.
- Mendefinisikan model data.
- Menyiapkan palet warna dan tipografi.

### Tahap 3: Implementasi UI

- Membuat header dan hero section.
- Membangun API Explorer.
- Membuat bagian proyek, about, skills, experience, dan contact.
- Mengimplementasikan responsive layout.
- Menambahkan interaksi dan animasi seperlunya.

### Tahap 4: Integrasi Data Statis

- Memisahkan konten ke dalam file TypeScript.
- Membuat fungsi simulasi API.
- Menangani response sukses dan error.
- Memastikan endpoint menampilkan data yang sesuai.
- Menjaga konsistensi tipe data.

### Tahap 5: Pengujian

- Menguji tampilan desktop dan mobile.
- Memeriksa navigasi dan interaksi keyboard.
- Memastikan tidak ada kesalahan TypeScript.
- Memeriksa error pada browser console.
- Menguji tautan repository, demo, dan kontak.
- Memeriksa performa dan aksesibilitas.

### Tahap 6: Deployment

- Membuat build produksi.
- Memilih platform hosting statis.
- Mengonfigurasi metadata halaman.
- Memastikan routing berfungsi jika menggunakan halaman detail.
- Memeriksa website setelah dipublikasikan.

## Kriteria Keberhasilan

Proyek dianggap siap dipublikasikan apabila:

- Identitas dan tujuan profesional terlihat jelas.
- Proyek utama mudah ditemukan.
- API Explorer menampilkan response sesuai endpoint.
- Response error ditangani dengan benar.
- Seluruh konten menggunakan data aktual.
- Tampilan responsif pada perangkat desktop dan mobile.
- Navigasi keyboard dan indikator fokus berfungsi.
- Tidak terdapat error penting pada console.
- Tautan kontak dan repository yang ditampilkan dapat digunakan.
- Website dapat dibangun dan di-deploy sebagai aplikasi statis.

## Rencana Pengembangan

Fitur berikut dapat dipertimbangkan setelah versi awal selesai:

- Filter proyek berdasarkan teknologi.
- Tombol untuk menyalin response JSON.
- Endpoint simulasi dengan parameter dan query.
- Tampilan detail proyek dengan diagram arsitektur.
- Syntax highlighting yang lebih lengkap.
- Tema terang sebagai alternatif tema gelap.
- Pengujian otomatis untuk fungsi simulasi API dan komponen penting.

Fitur backend, database, autentikasi, dan dashboard administrasi tidak termasuk dalam ruang lingkup versi awal.
