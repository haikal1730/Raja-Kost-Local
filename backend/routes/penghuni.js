const express = require("express");
const { db, nextId } = require("../db");
const router = express.Router();

router.get("/", (req, res) => {
  res.json(db.get("penghuni").value());
});

router.post("/", (req, res) => {
  const id = nextId("penghuni");
  const item = { id, status: "Aktif", ...req.body, id };
  db.get("penghuni").push(item).write();
  res.status(201).json(item);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const existing = db.get("penghuni").find({ id }).value();
  if (!existing) return res.status(404).json({ error: "Penghuni tidak ditemukan." });
  db.get("penghuni").find({ id }).assign(req.body).write();
  res.json(db.get("penghuni").find({ id }).value());
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  db.get("penghuni").remove({ id }).write();
  res.json({ ok: true });
});

module.exports = router;
