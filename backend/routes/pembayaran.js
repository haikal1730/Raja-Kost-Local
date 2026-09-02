const express = require("express");
const { db, nextId } = require("../db");
const router = express.Router();

router.get("/", (req, res) => {
  res.json(db.get("pembayaran").value());
});

router.post("/", (req, res) => {
  const id = nextId("pembayaran");
  const item = { id, status: "Menunggu", ...req.body, id };
  db.get("pembayaran").push(item).write();
  res.status(201).json(item);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const existing = db.get("pembayaran").find({ id }).value();
  if (!existing) return res.status(404).json({ error: "Pembayaran tidak ditemukan." });
  db.get("pembayaran").find({ id }).assign(req.body).write();
  res.json(db.get("pembayaran").find({ id }).value());
});

module.exports = router;
