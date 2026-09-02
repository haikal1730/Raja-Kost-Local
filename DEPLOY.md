# Deploy ke Online (Gratis)

Supaya bisa diakses siapa saja lewat internet (bukan cuma di laptop kamu), backend dan frontend di-deploy terpisah:

- **Backend** → [Render.com](https://render.com) (gratis, cocok untuk Node.js + Express)
- **Frontend** → [Vercel](https://vercel.com) (gratis, cocok untuk Vite/React)

Kamu butuh akun **GitHub**, **Render**, dan **Vercel** (semuanya bisa daftar gratis pakai email/Google).

---

## 0. Upload project ke GitHub

1. Buat repository baru di [github.com/new](https://github.com/new), misal namanya `raja-kost`
2. Di VS Code, buka Terminal di folder `raja-kost` (folder utama, bukan backend/frontend), lalu jalankan:
   ```bash
   git init
   git add .
   git commit -m "Raja Kost app"
   git branch -M main
   git remote add origin https://github.com/USERNAME-KAMU/raja-kost.git
   git push -u origin main
   ```
   (Ganti `USERNAME-KAMU` dengan username GitHub kamu. Kalau `git` belum terinstall, download dulu di [git-scm.com](https://git-scm.com))

---

## 1. Deploy Backend ke Render

1. Login ke [render.com](https://render.com) → **New +** → **Web Service**
2. Pilih **Build and deploy from a Git repository**, connect ke repo `raja-kost` yang tadi
3. Isi konfigurasi:
   - **Name**: `raja-kost-backend` (bebas)
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
4. Klik **Create Web Service**, tunggu proses deploy selesai (2–5 menit)
5. Setelah selesai, kamu akan dapat URL seperti `https://raja-kost-backend.onrender.com` — **catat URL ini**, dipakai di langkah 2.
6. Tes: buka `https://raja-kost-backend.onrender.com/api/kamar` di browser, harus muncul data JSON kamar.

> ⚠️ **Catatan tentang database di Render Free Tier**: database file (`db.json`) disimpan di disk sementara. Di paket gratis, data bisa **reset ke data awal** setiap kali service di-restart/redeploy atau "tidur" karena tidak dipakai. Untuk tugas kuliah/demo biasanya ini tidak masalah. Kalau butuh data yang benar-benar permanen, tambahkan **Persistent Disk** di Render (berbayar mulai starter plan), atau ganti ke database terkelola seperti MongoDB Atlas / Supabase (gratis, tapi perlu penyesuaian kode di `backend/db.js`).

---

## 2. Deploy Frontend ke Vercel

1. Login ke [vercel.com](https://vercel.com) → **Add New** → **Project**
2. Import repo `raja-kost` yang sama
3. Isi konfigurasi:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite (otomatis terdeteksi)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `dist` (default)
4. Sebelum klik Deploy, buka bagian **Environment Variables**, tambahkan:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://raja-kost-backend.onrender.com/api` (pakai URL backend kamu dari langkah 1, jangan lupa `/api` di akhir)
5. Klik **Deploy**, tunggu 1–2 menit
6. Selesai! Kamu akan dapat URL publik seperti `https://raja-kost.vercel.app` — ini yang bisa dibagikan ke dosen/client.

---

## 3. Update kalau ada perubahan kode

Setiap kali kamu edit kode dan mau update yang online:
```bash
git add .
git commit -m "update fitur X"
git push
```
Render & Vercel otomatis rebuild & redeploy setiap ada push baru ke GitHub — tidak perlu setting ulang.

---

## Alternatif Lebih Cepat (tanpa GitHub)

Kalau mau lebih instan tanpa setup GitHub, kamu bisa pakai:
- **Backend**: [Railway.app](https://railway.app) → New Project → Deploy from local folder (drag & drop folder `backend`)
- **Frontend**: [Netlify Drop](https://app.netlify.com/drop) → jalankan `npm run build` di folder `frontend` dulu (hasilnya di folder `dist`), lalu drag & drop folder `dist` itu ke halaman Netlify Drop

Cara ini lebih cepat tapi lebih susah di-update (harus upload ulang manual tiap ada perubahan), jadi disarankan tetap pakai cara GitHub + Render/Vercel di atas kalau projectnya masih akan dikembangkan.
