// FAKE: pengganti lowdb yang menyimpan data di memori (tanpa file db.json).
// Meniru bagian API lowdb/lodash yang dipakai routes/pemesanan.js:
//   db.get(koleksi).value() | .find(q).value() | .find(q).assign(p).write() | .push(item).write()
class FakeDb {
  constructor(state = {}) {
    this.state = state;
  }

  reset(state) {
    this.state = state;
  }

  get(nama) {
    const rows = this.state[nama];
    const cocok = (q) => (row) => Object.keys(q).every((k) => row[k] === q[k]);
    return {
      value: () => rows,
      find: (q) => ({
        value: () => rows.find(cocok(q)),
        assign: (patch) => ({
          write: () => {
            const row = rows.find(cocok(q));
            if (row) Object.assign(row, patch); // seperti lodash: aman bila data tidak ada
          },
        }),
      }),
      push: (item) => ({ write: () => { rows.push(item); } }),
    };
  }
}

module.exports = { FakeDb };
