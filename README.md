# Frontend Dashboard Freelance Manager

Dashboard React + Vite untuk membaca data dari backend REST API aplikasi manajemen freelance.

## Fitur

- Halaman overview untuk ringkasan data.
- Halaman GET All Data untuk `Freelancers`, `Klien`, `Proyek`, dan `Pembayaran`.
- Halaman GET By ID untuk setiap record.
- Fetch data menggunakan Axios dari backend.
- Tabel responsif dengan minimal 6 kolom.
- Struktur Atomic Design: `atoms`, `molecules`, `organisms`, `layouts`, dan `pages`.
- Pencarian untuk data yang didukung backend dan filter status untuk proyek/pembayaran.

## Menjalankan

```bash
npm install
npm run dev
```

Default API backend:

```env
VITE_API_URL=http://localhost:8080
```

Jika backend berjalan di host atau port berbeda, salin `.env.example` menjadi `.env` lalu sesuaikan nilai `VITE_API_URL`.
