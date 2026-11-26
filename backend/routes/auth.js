const express = require("express");
const { db, nextId } = require("../db");
const router = express.Router();

// POST /api/auth/login { username, password }
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Username dan password wajib diisi." });
  }
  const user = db.get("users").find({ username }).value();
  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Username atau password salah." });
  }
  const { password: _pw, ...safeUser } = user;
  res.json(safeUser);
});

// POST /api/auth/forgot-password { username, telp, newPassword }
// Mode lokal/demo: verifikasi username + nomor telepon yang terdaftar.
// Ini bukan reset email/OTP dan jangan dianggap aman untuk produksi.
router.post("/forgot-password", (req, res) => {
  const { username, telp, newPassword } = req.body;
  if (!username || !telp || !newPassword) {
    return res.status(400).json({ error: "Semua kolom wajib diisi." });
  }
  if (String(newPassword).length < 4) {
    return res.status(400).json({ error: "Password baru minimal 4 karakter." });
  }
  const user = db.get("users").find({ username: String(username).trim() }).value();
  if (!user || !user.telp || String(user.telp).replace(/\D/g, "") !== String(telp).replace(/\D/g, "")) {
    return res.status(400).json({ error: "Username atau nomor telepon tidak cocok dengan data akun." });
  }
  db.get("users").find({ id: user.id }).assign({ password: newPassword }).write();
  res.json({ message: "Password berhasil diubah. Silakan login dengan password baru." });
});

// POST /api/auth/register { username, password, nama, telp }
router.post("/register", (req, res) => {
  const { username, password, nama, telp } = req.body;
  if (!username || !password || !nama) {
    return res.status(400).json({ error: "Nama, username, dan password wajib diisi." });
  }
  if (password.length < 4) {
    return res.status(400).json({ error: "Password minimal 4 karakter." });
  }
  const exists = db.get("users").find({ username }).value();
  if (exists) {
    return res.status(409).json({ error: "Username sudah dipakai, coba yang lain." });
  }

  const id = nextId("users");
  const user = { id, username, password, nama, telp: telp || "", role: "penghuni", penghuni_id: null };
  db.get("users").push(user).write();

  const { password: _pw, ...safeUser } = user;
  res.status(201).json(safeUser);
});

module.exports = router;
