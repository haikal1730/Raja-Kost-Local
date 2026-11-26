// Small fetch helper for talking to the backend REST API.
// Locally this points at http://localhost:3001. When deployed, set VITE_API_URL
// (in frontend/.env, see .env.example) to your deployed backend's URL, e.g.
// https://raja-kost-backend.onrender.com/api
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request gagal (${res.status})`);
  return data;
}

export const api = {
  login: (username, password) =>
    request("/auth/login", { method: "POST", body: JSON.stringify({ username, password }) }),
  register: (body) => request("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  forgotPassword: (body) => request("/auth/forgot-password", { method: "POST", body: JSON.stringify(body) }),

  getKamar: () => request("/kamar"),
  createKamar: (body) => request("/kamar", { method: "POST", body: JSON.stringify(body) }),
  updateKamar: (id, body) => request(`/kamar/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  deleteKamar: (id) => request(`/kamar/${id}`, { method: "DELETE" }),

  getPenghuni: () => request("/penghuni"),
  createPenghuni: (body) => request("/penghuni", { method: "POST", body: JSON.stringify(body) }),
  updatePenghuni: (id, body) => request(`/penghuni/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  deletePenghuni: (id) => request(`/penghuni/${id}`, { method: "DELETE" }),

  getFasilitas: () => request("/fasilitas"),
  createFasilitas: (body) => request("/fasilitas", { method: "POST", body: JSON.stringify(body) }),
  updateFasilitas: (id, body) => request(`/fasilitas/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  deleteFasilitas: (id) => request(`/fasilitas/${id}`, { method: "DELETE" }),

  getPemesanan: () => request("/pemesanan"),
  createPemesanan: (body) => request("/pemesanan", { method: "POST", body: JSON.stringify(body) }),
  updatePemesananStatus: (id, status) =>
    request(`/pemesanan/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),

  getPembayaran: () => request("/pembayaran"),
  createPembayaran: (body) => request("/pembayaran", { method: "POST", body: JSON.stringify(body) }),

  getLaporanSummary: () => request("/laporan/summary"),
};
