# Raja Kost — Sistem Informasi Manajemen Kost

Project ini terdiri dari 2 bagian:

- **backend/** — REST API (Node.js + Express) dengan database file-based (JSON, via `lowdb`). Data tersimpan otomatis di `backend/data/db.json`.
- **frontend/** — Aplikasi React (Vite + Tailwind CSS) yang terhubung ke backend di atas.

Semua fitur (login, data kamar, penghuni, fasilitas, pemesanan, pembayaran, laporan) sudah tersambung ke database — bukan lagi data statis. Kalau kamu pesan kamar sebagai penghuni, datanya beneran tersimpan dan bisa dikonfirmasi/ditolak oleh admin.

## Cara Menjalankan (dari VS Code)

Buka folder `raja-kost` ini di VS Code, lalu buka **2 terminal terpisah** (Terminal → New Terminal, klik ikon `+` untuk terminal kedua).

**Terminal 1 — jalankan backend:**
```bash
cd backend
npm install
npm run dev
```
Backend akan jalan di `http://localhost:3001`.

**Terminal 2 — jalankan frontend:**
```bash
cd frontend
npm install
npm run dev
```
Frontend akan jalan di `http://localhost:5173` — buka alamat itu di browser.

> Penting: backend harus tetap berjalan (jangan ditutup terminalnya) selagi kamu memakai frontend, karena semua data (kamar, penghuni, pemesanan, dst) diambil & disimpan lewat backend.

## Akun Demo

| Role     | Username | Password  |
|----------|----------|-----------|
| Admin    | admin    | admin123  |
| Owner    | owner    | owner123  |
| Penghuni | budi     | budi123   |

Selain akun demo di atas, **siapa saja bisa mendaftar akun sendiri** lewat tombol "Daftar sebagai penghuni" di halaman login — otomatis jadi akun dengan role Penghuni yang bisa langsung cari & pesan kamar.

## Deploy ke Online (Publik)

Kalau mau aplikasi ini bisa diakses lewat internet (bukan cuma di laptop kamu) — misalnya untuk keperluan tugas kuliah/demo ke client — ikuti panduan lengkap di **[DEPLOY.md](./DEPLOY.md)**. Pakai layanan gratis (Render untuk backend, Vercel untuk frontend).

## Struktur Database

Database berbentuk file JSON di `backend/data/db.json`, otomatis dibuat & diisi data contoh saat backend pertama kali dijalankan. Isinya berupa koleksi:
- `users` — akun login
- `kamar` — daftar kamar & status hunian
- `penghuni` — data penghuni aktif
- `fasilitas` — daftar fasilitas kost
- `pemesanan` — pemesanan kamar oleh penghuni (status: Menunggu / Dikonfirmasi / Dibatalkan)
- `pembayaran` — riwayat transaksi pembayaran

Kamu bisa buka file itu langsung untuk melihat/mengedit data secara manual, atau hapus filenya untuk reset ke data awal (backend akan membuatnya ulang otomatis).

## Alur Pemesanan Kamar (Penghuni)

1. Daftar akun baru (atau login sebagai **budi** / budi123)
2. Buka menu **Cari Kamar**, klik **Pesan** pada kamar berstatus "Kosong"
3. Isi tanggal mulai & durasi sewa, klik **Kirim Pemesanan** → tersimpan ke `pemesanan` di database, dan status kamar otomatis berubah jadi "Dipesan"
4. Login sebagai **Admin**, buka menu **Pemesanan** → klik **Konfirmasi** atau **Tolak**
   - Konfirmasi → status kamar jadi "Terisi", data penghuni otomatis dibuat & dikaitkan ke akun penghuni tsb (jadi dashboard-nya langsung update)
   - Tolak → status kamar kembali "Kosong"

## Mengganti ke Database SQL Sungguhan (opsional)

Struktur `backend/routes/*.js` sudah dipisah per entitas supaya gampang diganti. Kalau nanti mau pindah ke PostgreSQL/MySQL/SQLite asli, cukup ganti isi `backend/db.js` (dan pemanggilan `db.get(...)` di tiap route) dengan query ke database pilihanmu — struktur endpoint di frontend (`frontend/src/api.js`) tidak perlu diubah.
