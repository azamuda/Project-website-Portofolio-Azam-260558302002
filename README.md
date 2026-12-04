# Portofolio — Azam Muda Kafilaya

Website portofolio pribadi **Azam Muda Kafilaya** (*Junior Software Engineer & UI/UX Designer*, Mahasiswa Teknologi Rekayasa Perangkat Lunak — Politeknik IDN). Dirancang dengan gaya editorial modern yang interaktif, responsif, dan menampilkan karya aplikasi web serta sertifikasi kompetensi resmi.

🔗 **Live Repository:** [https://github.com/azamuda/Project-website-Portofolio-Azam-260558302002](https://github.com/azamuda/Project-website-Portofolio-Azam-260558302002)

---

## ✨ Fitur Utama

- **Opening Curtain Preloader** — Animasi tirai pembuka editorial dengan progress counter `000%`–`100%` dan tombol lewati.
- **Kinetic 3D Twisted Hero Title** — Tipografi **PORTFOLIO** dua untaian (*solid* & *outline*) yang melengkung dan berputar kontinu dalam perspektif 3D.
- **01 / Tentang Saya** — Ringkasan profil, keahlian utama, dan latar belakang pendidikan.
- **02 / Pilihan Karya (Dual Mode: Grid & Horizontal 3D Stack)**
  - **Proyek Web (`04`):** *Dompi — Dompet Pintar*, *E-Report — Layanan Pengaduan Publik* (terhubung langsung ke [e-report.zamore.my.id](https://e-report.zamore.my.id/)), *Memora — Digital Memory Vault*, dan *Cale — Calendar & Tasks Planner*.
  - **Sertifikat Resmi (`05`):** Sertifikasi kelulusan dari SantriKoding.com (Next.js, Bun + Hono + React TS, Express + React, Express + Flutter, Rust + Vue) lengkap dengan ID kredensial dan tautan verifikasi.
  - **Modal Detail Spesifikasi:** Menampilkan pratinjau utuh, ringkasan proyek, arsitektur UI/UX & Engineering, serta daftar teknologi.
- **03 / Perjalanan & Pendidikan** — Linimasa perkembangan akademis dan eksplorasi teknologi.
- **04 / Kontak Langsung** — Tombol aksi terhubung langsung ke Email (`azamuda04@gmail.com`) dan WhatsApp.

---

## 🛠️ Teknologi yang Digunakan

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **UI Library:** [React 19](https://react.dev/)
- **Bahasa:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** CSS3 Custom Properties, 3D Transforms, Keyframe Animations & [Tailwind CSS v4](https://tailwindcss.com/)
- **Analytics:** `@vercel/analytics`

---

## 📁 Struktur Folder

```text
├── app/
│   ├── globals.css        # Styling global, animasi 3D, grid, modal & responsivitas
│   ├── layout.tsx         # Root layout, metadata SEO & viewport
│   └── page.tsx           # Halaman utama portofolio & komponen interaktif
├── components/
│   └── ui/                # Komponen UI reusable (button)
├── lib/
│   └── utils.ts           # Helper utilitas className
├── public/
│   └── assets/
│       ├── certificates/  # Gambar sertifikat resmi (serti-1.png .. serti-5.png)
│       └── *.jpg / *.png  # Screenshot proyek web & foto profil
├── next.config.mjs        # Konfigurasi Next.js
├── package.json           # Daftar dependensi dan skrip NPM/PNPM
├── tsconfig.json          # Konfigurasi TypeScript
└── README.md              # Dokumentasi project
```

---

## 🚀 Langkah Menjalankan Project Secara Lokal

### Prasyarat
- **Node.js** versi `18.18+` atau `20+`
- **npm** atau **pnpm**

### 1. Clone Repository
```bash
git clone https://github.com/azamuda/Project-website-Portofolio-Azam-260558302002.git
cd Project-website-Portofolio-Azam-260558302002
```

### 2. Install Dependensi
```bash
npm install
# atau
pnpm install
```

### 3. Jalankan Server Pengembangan
```bash
npm run dev
```
Buka browser dan kunjungi [http://localhost:3000](http://localhost:3000).

### 4. Build Produksi (Opsional)
```bash
npm run build
npm run start
```
