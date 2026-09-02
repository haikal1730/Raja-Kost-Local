const express = require("express");
const { db, nextId } = require("../db");
const router = express.Router();

router.get("/", (req, res) => {
  res.json(db.get("fasilitas").value());
});

router.post("/", (req, res) => {
  const id = nextId("fasilitas");
  const item = { id, icon: "wifi", ...req.body, id };
  db.get("fasilitas").push(item).write();
  res.status(201).json(item);
});

router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const existing = db.get("fasilitas").find({ id }).value();
  if (!existing) return res.status(404).json({ error: "Fasilitas tidak ditemukan." });
  db.get("fasilitas").find({ id }).assign(req.body).write();
  res.json(db.get("fasilitas").find({ id }).value());
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  db.get("fasilitas").remove({ id }).write();
  res.json({ ok: true });
});

module.exports = router;
