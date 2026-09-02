const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/kamar", require("./routes/kamar"));
app.use("/api/penghuni", require("./routes/penghuni"));
app.use("/api/fasilitas", require("./routes/fasilitas"));
app.use("/api/pemesanan", require("./routes/pemesanan"));
app.use("/api/pembayaran", require("./routes/pembayaran"));
app.use("/api/laporan", require("./routes/laporan"));

app.get("/", (req, res) => {
  res.json({ ok: true, message: "Raja Kost API is running. Coba /api/kamar" });
});

app.listen(PORT, () => {
  console.log(`Raja Kost API jalan di http://localhost:${PORT}`);
});
