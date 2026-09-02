// db.js — lowdb (file-based JSON database, zero native dependencies).
// Data disimpan di backend/data/db.json dan otomatis dibuat saat pertama kali dijalankan.
const path = require("path");
const fs = require("fs");
const low = require("lowdb");
const FileSync = require("lowdb/adapters/FileSync");

const dataDir = path.join(__dirname, "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

const adapter = new FileSync(path.join(dataDir, "db.json"));
const db = low(adapter);

const seed = {
  users: [
    { id: 1, username: "admin", password: "admin123", role: "admin", nama: "Admin Raja Kost" },
    { id: 2, username: "owner", password: "owner123", role: "owner", nama: "Pemilik Kost" },
    { id: 3, username: "budi", password: "budi123", role: "penghuni", nama: "Budi Santoso", penghuni_id: 1 },
  ],
  kamar: [
    { id: 1, no: "101", tipe: "Standar", lantai: "1", harga: 1500000, status: "Terisi", penghuni_id: 1, fasilitas: ["WiFi", "Kamar Mandi Dalam"] },
    { id: 2, no: "102", tipe: "Standar", lantai: "1", harga: 1500000, status: "Kosong", penghuni_id: null, fasilitas: ["WiFi", "Kamar Mandi Dalam"] },
    { id: 3, no: "103", tipe: "Standar", lantai: "1", harga: 1500000, status: "Kosong", penghuni_id: null, fasilitas: ["WiFi", "Kamar Mandi Dalam"] },
    { id: 4, no: "201", tipe: "Deluxe", lantai: "2", harga: 2200000, status: "Terisi", penghuni_id: 2, fasilitas: ["WiFi", "AC", "Kamar Mandi Dalam"] },
    { id: 5, no: "205", tipe: "Deluxe", lantai: "2", harga: 2200000, status: "Kosong", penghuni_id: null, fasilitas: ["WiFi", "AC", "Kamar Mandi Dalam"] },
    { id: 6, no: "301", tipe: "Premium", lantai: "3", harga: 3000000, status: "Perbaikan", penghuni_id: null, fasilitas: ["WiFi", "AC", "TV", "Kamar Mandi Dalam"] },
    { id: 7, no: "302", tipe: "Premium", lantai: "3", harga: 3000000, status: "Terisi", penghuni_id: 3, fasilitas: ["WiFi", "AC", "TV", "Kamar Mandi Dalam"] },
  ],
  penghuni: [
    { id: 1, nama: "Budi Santoso", kamar_id: 1, telp: "0812-3456-7890", tgl_masuk: "2023-01-01", status: "Aktif" },
    { id: 2, nama: "Rina Marlina", kamar_id: 4, telp: "0813-2233-4455", tgl_masuk: "2023-02-15", status: "Aktif" },
    { id: 3, nama: "Dewi Anggraini", kamar_id: 7, telp: "0857-1122-3344", tgl_masuk: "2023-03-03", status: "Aktif" },
  ],
  fasilitas: [
    { id: 1, icon: "wifi", title: "WiFi Berkecepatan Tinggi", desc: "Koneksi internet stabil 100Mbps tersedia 24 jam" },
    { id: 2, icon: "shower", title: "Kamar Mandi Dalam", desc: "Dilengkapi shower, kloset duduk, dan water heater" },
    { id: 3, icon: "car", title: "Area Parkir Luas", desc: "Kapasitas hingga 20 motor dan 5 mobil, aman" },
    { id: 4, icon: "camera", title: "CCTV 24 Jam", desc: "Keamanan terjamin dengan kamera pengawas di seluruh area" },
  ],
  pemesanan: [
    { id: 1, nama: "Andi Wijaya", kamar_id: 3, tanggal: "2023-10-10", durasi: "3 bulan", status: "Menunggu" },
  ],
  pembayaran: [
    { id: 1, penghuni_id: 1, kamar_id: 1, tanggal: "2023-10-03", metode: "Transfer Bank", jumlah: 1500000, status: "Lunas" },
    { id: 2, penghuni_id: 2, kamar_id: 4, tanggal: "2023-10-11", metode: "E-Wallet", jumlah: 2200000, status: "Lunas" },
    { id: 3, penghuni_id: 3, kamar_id: 7, tanggal: "2023-10-05", metode: "Tunai", jumlah: 3000000, status: "Menunggu" },
  ],
  _meta: { nextId: { kamar: 8, penghuni: 4, fasilitas: 5, pemesanan: 2, pembayaran: 4, users: 4 } },
};

// Only seed if the db file is empty/new
db.defaults(seed).write();

function nextId(collection) {
  const meta = db.get("_meta.nextId").value() || {};
  const id = meta[collection] || 1;
  db.set(`_meta.nextId.${collection}`, id + 1).write();
  return id;
}

module.exports = { db, nextId };
