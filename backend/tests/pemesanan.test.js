// Unit test: routes/pemesanan.js
//   - PATCH /:id (konfirmasi / tolak pemesanan)  -> fokus analisis White-Box Pre-Lab (TC-01 s.d. TC-07)
//   - GET /  dan  POST /  (penghuni membuat pemesanan) -> melengkapi cakupan seluruh file
// Pola: Arrange - Act - Assert (AAA)
//
// Test Double yang dipakai:
//   1. FAKE  : FakeDb (helpers/fakeDb.js) menggantikan lowdb yang menulis ke file db.json
//   2. STUB  : nextId menghasilkan ID deterministik (4, 5, ...) tanpa menyentuh counter database
//   3. MOCK  : objek res (status & json) memverifikasi kode status dan isi respons yang dikirim handler

jest.mock("../db", () => {
  const { FakeDb } = require("./helpers/fakeDb");
  return { db: new FakeDb(), nextId: jest.fn() };
});

const { db, nextId } = require("../db");
const router = require("../routes/pemesanan");

// Ambil fungsi handler langsung dari router (tanpa HTTP/server)
const ambilHandler = (method, path) =>
  router.stack.find((layer) => layer.route && layer.route.path === path && layer.route.methods[method]).route.stack[0].handle;
const handler = ambilHandler("patch", "/:id");

// ---------- data uji (Arrange bersama) ----------
const buildState = () => ({
  users: [
    { id: 3, username: "budi", role: "penghuni", penghuni_id: 1 },                 // sudah punya data penghuni
    { id: 4, username: "citra", role: "penghuni", telp: "0811-0000-1111" },         // belum punya penghuni_id
  ],
  kamar: [
    { id: 2, no: "102", status: "Dipesan", penghuni_id: null },
    { id: 3, no: "103", status: "Dipesan", penghuni_id: null },
    { id: 5, no: "205", status: "Dipesan", penghuni_id: null },
    { id: 6, no: "301", status: "Dipesan", penghuni_id: null },
    { id: 7, no: "302", status: "Dipesan", penghuni_id: null },
  ],
  penghuni: [{ id: 1, nama: "Budi Santoso", kamar_id: 1, telp: "0812-3456-7890", status: "Aktif" }],
  pemesanan: [
    { id: 1, nama: "Andi Wijaya", kamar_id: 3, tanggal: "2023-10-10", durasi: "3 bulan", status: "Menunggu" },                 // tanpa user_id
    { id: 2, nama: "Budi Santoso", kamar_id: 2, tanggal: "2026-01-01", durasi: "1 bulan", status: "Menunggu", user_id: 3 },
    { id: 3, nama: "Citra Lestari", kamar_id: 5, tanggal: "2026-02-01", durasi: "6 bulan", status: "Menunggu", user_id: 4 },
    { id: 4, nama: "Dodi Pratama", kamar_id: 6, tanggal: "2026-03-01", durasi: "2 bulan", status: "Menunggu" },
    { id: 5, nama: "Eko Saputra", kamar_id: 7, tanggal: "2026-04-01", durasi: "4 bulan", status: "Menunggu", user_id: 99 }, // akun tidak ada
  ],
});

// MOCK untuk response Express: mencatat panggilan status() dan json()
const buatResMock = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

const patch = ({ id, status }, res) => handler({ params: { id: String(id) }, body: { status } }, res);
const ambil = (koleksi, id) => db.get(koleksi).find({ id }).value();

beforeEach(() => {
  db.reset(buildState());
  // STUB: nextId selalu mengembalikan 4, lalu 5, dst.
  let berikut = 4;
  nextId.mockReset();
  nextId.mockImplementation(() => berikut++);
});

describe("PATCH /:id - konfirmasi/tolak pemesanan", () => {
  describe("skenario negatif", () => {
    test("TC-01: pemesanan tidak ditemukan -> 404 dan data tidak berubah", () => {
      // Arrange
      const sebelum = JSON.parse(JSON.stringify(db.state));
      const res = buatResMock();

      // Act
      patch({ id: 999, status: "Dikonfirmasi" }, res);

      // Assert
      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({ error: "Pemesanan tidak ditemukan." });
      expect(db.state).toEqual(sebelum);
    });

    test("TC-06: status di luar Dikonfirmasi/Dibatalkan -> status tersimpan, kamar dan penghuni tidak berubah (perilaku saat ini)", () => {
      // Arrange
      const res = buatResMock();

      // Act
      patch({ id: 4, status: "Selesai" }, res);

      // Assert
      expect(ambil("pemesanan", 4).status).toBe("Selesai");
      expect(ambil("kamar", 6).status).toBe("Dipesan");
      expect(db.get("penghuni").value()).toHaveLength(1);
      expect(res.json).toHaveBeenCalledWith(ambil("pemesanan", 4));
    });
  });

  describe("konfirmasi pemesanan (Dikonfirmasi)", () => {
    test("TC-02: akun sudah punya penghuni_id -> data penghuni lama dipakai ulang", () => {
      // Arrange
      const res = buatResMock();

      // Act
      patch({ id: 2, status: "Dikonfirmasi" }, res);

      // Assert
      expect(ambil("pemesanan", 2).status).toBe("Dikonfirmasi");
      expect(ambil("kamar", 2)).toMatchObject({ status: "Terisi", penghuni_id: 1 });
      expect(ambil("penghuni", 1)).toMatchObject({ kamar_id: 2, status: "Aktif" });
      expect(db.get("penghuni").value()).toHaveLength(1);
      expect(res.json).toHaveBeenCalledWith(ambil("pemesanan", 2));
    });

    test("TC-03: akun belum punya penghuni_id -> penghuni baru dibuat dan ditautkan ke akun", () => {
      // Arrange
      const res = buatResMock();

      // Act
      patch({ id: 3, status: "Dikonfirmasi" }, res);

      // Assert
      expect(ambil("penghuni", 4)).toEqual({
        id: 4, nama: "Citra Lestari", kamar_id: 5, telp: "0811-0000-1111", tgl_masuk: "2026-02-01", status: "Aktif",
      });
      expect(ambil("users", 4).penghuni_id).toBe(4);
      expect(ambil("kamar", 5)).toMatchObject({ status: "Terisi", penghuni_id: 4 });
      expect(ambil("pemesanan", 3).status).toBe("Dikonfirmasi");
    });

    test("TC-05: pemesanan tanpa user_id -> penghuni baru dengan telp '-' dan tidak ada akun yang diubah", () => {
      // Arrange
      const res = buatResMock();

      // Act
      patch({ id: 1, status: "Dikonfirmasi" }, res);

      // Assert
      expect(ambil("penghuni", 4)).toMatchObject({ nama: "Andi Wijaya", kamar_id: 3, telp: "-", tgl_masuk: "2023-10-10", status: "Aktif" });
      expect(ambil("kamar", 3)).toMatchObject({ status: "Terisi", penghuni_id: 4 });
      expect(ambil("users", 3).penghuni_id).toBe(1);
      expect(ambil("users", 4).penghuni_id).toBeUndefined();
    });

    test("TC-07: user_id ada tetapi akun tidak ditemukan -> penghuni baru dengan telp '-'", () => {
      // Arrange
      const res = buatResMock();

      // Act
      patch({ id: 5, status: "Dikonfirmasi" }, res);

      // Assert
      expect(ambil("penghuni", 4)).toMatchObject({ nama: "Eko Saputra", kamar_id: 7, telp: "-", status: "Aktif" });
      expect(ambil("kamar", 7)).toMatchObject({ status: "Terisi", penghuni_id: 4 });
      expect(res.json).toHaveBeenCalledWith(ambil("pemesanan", 5));
    });
  });

  describe("tolak pemesanan (Dibatalkan)", () => {
    test("TC-04: kamar kembali Kosong dan tidak ada penghuni baru", () => {
      // Arrange
      const res = buatResMock();

      // Act
      patch({ id: 4, status: "Dibatalkan" }, res);

      // Assert
      expect(ambil("pemesanan", 4).status).toBe("Dibatalkan");
      expect(ambil("kamar", 6).status).toBe("Kosong");
      expect(db.get("penghuni").value()).toHaveLength(1);
      expect(res.json).toHaveBeenCalledWith(ambil("pemesanan", 4));
    });
  });
});

describe("GET / - daftar pemesanan", () => {
  test("mengembalikan seluruh data pemesanan", () => {
    // Arrange
    const res = buatResMock();

    // Act
    ambilHandler("get", "/")({}, res);

    // Assert
    expect(res.json).toHaveBeenCalledWith(db.get("pemesanan").value());
    expect(db.get("pemesanan").value()).toHaveLength(5);
  });
});

describe("POST / - penghuni membuat pemesanan baru", () => {
  const post = ambilHandler("post", "/");

  test("kamar tidak ditemukan -> 404 dan tidak ada pemesanan baru", () => {
    // Arrange
    const res = buatResMock();

    // Act
    post({ body: { nama: "Fajar", kamar_id: 999, tanggal: "2026-05-01", durasi: "1 bulan" } }, res);

    // Assert
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: "Kamar tidak ditemukan." });
    expect(db.get("pemesanan").value()).toHaveLength(5);
  });

  test("kamar tidak berstatus Kosong -> 400 dan status kamar tidak berubah", () => {
    // Arrange (kamar 3 berstatus Dipesan)
    const res = buatResMock();

    // Act
    post({ body: { nama: "Fajar", kamar_id: 3, tanggal: "2026-05-01", durasi: "1 bulan" } }, res);

    // Assert
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: "Kamar sudah tidak tersedia." });
    expect(ambil("kamar", 3).status).toBe("Dipesan");
    expect(db.get("pemesanan").value()).toHaveLength(5);
  });

  test("kamar Kosong -> 201, pemesanan Menunggu dibuat, kamar menjadi Dipesan", () => {
    // Arrange
    db.get("kamar").find({ id: 2 }).assign({ status: "Kosong" }).write();
    nextId.mockImplementation(() => 6);
    const res = buatResMock();
    const body = { nama: "Fajar", kamar_id: "2", tanggal: "2026-05-01", durasi: "1 bulan", user_id: 4 };

    // Act
    post({ body }, res);

    // Assert
    const dibuat = { id: 6, nama: "Fajar", kamar_id: 2, tanggal: "2026-05-01", durasi: "1 bulan", status: "Menunggu", user_id: 4 };
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(dibuat);
    expect(ambil("pemesanan", 6)).toEqual(dibuat);
    expect(ambil("kamar", 2).status).toBe("Dipesan");
  });

  test("tanpa user_id -> user_id disimpan sebagai null", () => {
    // Arrange
    db.get("kamar").find({ id: 2 }).assign({ status: "Kosong" }).write();
    nextId.mockImplementation(() => 6);
    const res = buatResMock();

    // Act
    post({ body: { nama: "Gita", kamar_id: 2, tanggal: "2026-06-01", durasi: "2 bulan" } }, res);

    // Assert
    expect(ambil("pemesanan", 6).user_id).toBeNull();
  });
});

// Temuan dari analisis White-Box (Pre-Lab). Tes ini menyatakan perilaku YANG DIHARAPKAN.
// Memakai test.failing: lulus selama defect masih ada, dan akan gagal begitu defect diperbaiki
// (artinya tes ini bisa diubah menjadi test biasa).
describe("temuan defect (perilaku yang diharapkan belum terpenuhi)", () => {
  test.failing("DEF-01: status di luar Dikonfirmasi/Dibatalkan seharusnya ditolak (400) dan tidak disimpan", () => {
    // Arrange
    const res = buatResMock();

    // Act
    patch({ id: 4, status: "Selesai" }, res);

    // Assert
    expect(res.status).toHaveBeenCalledWith(400);
    expect(ambil("pemesanan", 4).status).toBe("Menunggu");
  });

  test.failing("DEF-02: konfirmasi dua kali tidak boleh membuat data penghuni ganda", () => {
    // Arrange / Act
    patch({ id: 1, status: "Dikonfirmasi" }, buatResMock());
    patch({ id: 1, status: "Dikonfirmasi" }, buatResMock());

    // Assert: 1 penghuni awal + 1 penghuni baru
    expect(db.get("penghuni").value()).toHaveLength(2);
  });

  test.failing("DEF-03: konfirmasi seharusnya ditolak bila kamar sudah tidak berstatus Dipesan", () => {
    // Arrange: kamar sudah diambil pihak lain
    db.get("kamar").find({ id: 3 }).assign({ status: "Terisi" }).write();
    const res = buatResMock();

    // Act
    patch({ id: 1, status: "Dikonfirmasi" }, res);

    // Assert
    expect(res.status).toHaveBeenCalledWith(400);
  });
});
