const express = require("express");
const { db, nextId } = require("../db");
const router = express.Router();

router.get("/", (req, res) => {
  res.json(db.get("kamar").value());
});

router.get("/:id", (req, res) => {
  const item = db.get("kamar").find({ id: Number(req.params.id) }).value();
  if (!item) return res.status(404).json({ error: "Kamar tidak ditemukan." });
  res.json(item);
});

router.post("/", (req, res) => {
  const id = nextId("kamar");
  const item = { id, status: "Kosong", penghuni_id: null, fasilitas: [], ...req.body, id };
  db.get("kamar").push(item).write();
  res.status(201).json(item);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const existing = db.get("kamar").find({ id }).value();
  if (!existing) return res.status(404).json({ error: "Kamar tidak ditemukan." });
  db.get("kamar").find({ id }).assign(req.body).write();
  res.json(db.get("kamar").find({ id }).value());
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  db.get("kamar").remove({ id }).write();
  res.json({ ok: true });
});

module.exports = router;
