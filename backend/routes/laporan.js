const express = require("express");
const { db } = require("../db");
const router = express.Router();

router.get("/summary", (req, res) => {
  const kamar = db.get("kamar").value();
  const penghuni = db.get("penghuni").value();
  const pembayaran = db.get("pembayaran").value();
  const pemesanan = db.get("pemesanan").value();

  const totalKamar = kamar.length;
  const kosong = kamar.filter((k) => k.status === "Kosong").length;
  const terisi = kamar.filter((k) => k.status === "Terisi").length;
  const dipesan = kamar.filter((k) => k.status === "Dipesan").length;
  const totalPendapatan = pembayaran.filter((p) => p.status === "Lunas").reduce((s, p) => s + p.jumlah, 0);
  const menunggu = pembayaran.filter((p) => p.status === "Menunggu").length;
  const okupansi = totalKamar ? Math.round(((terisi + dipesan) / totalKamar) * 100) : 0;

  res.json({
    totalKamar,
    kosong,
    terisi,
    dipesan,
    totalPenghuni: penghuni.length,
    totalPendapatan,
    pembayaranMenunggu: menunggu,
    pemesananBaru: pemesanan.filter((p) => p.status === "Menunggu").length,
    okupansi,
  });
});

module.exports = router;
