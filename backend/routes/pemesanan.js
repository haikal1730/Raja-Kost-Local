const express = require("express");
const { db, nextId } = require("../db");
const router = express.Router();

router.get("/", (req, res) => {
  res.json(db.get("pemesanan").value());
});

// Penghuni membuat pemesanan baru
router.post("/", (req, res) => {
  const { nama, kamar_id, tanggal, durasi, user_id } = req.body;
  const kamar = db.get("kamar").find({ id: Number(kamar_id) }).value();
  if (!kamar) return res.status(404).json({ error: "Kamar tidak ditemukan." });
  if (kamar.status !== "Kosong") return res.status(400).json({ error: "Kamar sudah tidak tersedia." });

  const id = nextId("pemesanan");
  const item = { id, nama, kamar_id: Number(kamar_id), tanggal, durasi, status: "Menunggu", user_id: user_id || null };
  db.get("pemesanan").push(item).write();
  db.get("kamar").find({ id: Number(kamar_id) }).assign({ status: "Dipesan" }).write();
  res.status(201).json(item);
});

// Admin konfirmasi / tolak pemesanan
router.patch("/:id", (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body; // "Dikonfirmasi" | "Dibatalkan"
  const pesanan = db.get("pemesanan").find({ id }).value();
  if (!pesanan) return res.status(404).json({ error: "Pemesanan tidak ditemukan." });

  db.get("pemesanan").find({ id }).assign({ status }).write();

  if (status === "Dikonfirmasi") {
    db.get("kamar").find({ id: pesanan.kamar_id }).assign({ status: "Terisi" }).write();

    // Buat (atau pakai ulang) data penghuni, lalu kaitkan ke akun user pemesan
    let penghuniId = null;
    const user = pesanan.user_id ? db.get("users").find({ id: pesanan.user_id }).value() : null;
    if (user && user.penghuni_id) {
      penghuniId = user.penghuni_id;
      db.get("penghuni").find({ id: penghuniId }).assign({ kamar_id: pesanan.kamar_id, status: "Aktif" }).write();
    } else {
      penghuniId = nextId("penghuni");
      db.get("penghuni").push({
        id: penghuniId,
        nama: pesanan.nama,
        kamar_id: pesanan.kamar_id,
        telp: user?.telp || "-",
        tgl_masuk: pesanan.tanggal,
        status: "Aktif",
      }).write();
      if (user) db.get("users").find({ id: user.id }).assign({ penghuni_id: penghuniId }).write();
    }
    db.get("kamar").find({ id: pesanan.kamar_id }).assign({ penghuni_id: penghuniId }).write();
  } else if (status === "Dibatalkan") {
    db.get("kamar").find({ id: pesanan.kamar_id }).assign({ status: "Kosong" }).write();
  }
  res.json(db.get("pemesanan").find({ id }).value());
});

module.exports = router;
