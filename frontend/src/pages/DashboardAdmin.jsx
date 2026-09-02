import React from "react";
import { Icon, icons } from "../icons";
import { cx, Card, CardHeader, Badge, StatCard, Table, PageHeader } from "../ui";
import { api } from "../api";

export function StatusBadge({ status }) {
  const map = { Menunggu: "warning", Dikonfirmasi: "success", Dibatalkan: "danger", Lunas: "success", Terlambat: "danger", Kosong: "gray", Terisi: "info", Dipesan: "warning", Perbaikan: "gray", Aktif: "success", Keluar: "gray" };
  return <Badge tone={map[status] || "neutral"}>{status}</Badge>;
}

const idr = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

export default function DashboardAdminPage() {
  const [summary, setSummary] = React.useState(null);
  const [pemesanan, setPemesanan] = React.useState([]);
  const [pembayaran, setPembayaran] = React.useState([]);
  const [kamarMap, setKamarMap] = React.useState({});
  const [loading, setLoading] = React.useState(true);
  const [err, setErr] = React.useState("");

  React.useEffect(() => {
    Promise.all([api.getLaporanSummary(), api.getPemesanan(), api.getPembayaran(), api.getKamar()])
      .then(([s, p, pay, kamar]) => {
        setSummary(s);
        setPemesanan(p.slice(-5).reverse());
        setPembayaran(pay.slice(-5).reverse());
        setKamarMap(Object.fromEntries(kamar.map((k) => [k.id, k])));
      })
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (err) return <p className="text-sm text-[#dc2626]">Gagal memuat data: {err}</p>;
  if (loading) return <p className="text-sm text-[#6b7280]">Memuat...</p>;

  return (
    <div>
      <PageHeader title="Dashboard Admin" subtitle="Ringkasan operasional dan status Raja Kost." />
      <div className="flex flex-wrap gap-4 mb-6">
        <StatCard label="Total Kamar" value={summary.totalKamar} icon={<Icon path={icons.bed} className="w-4 h-4" />} tone="neutral" />
        <StatCard label="Kamar Tersedia" value={summary.kosong} icon={<Icon path={icons.check} className="w-4 h-4" />} tone="green" />
        <StatCard label="Kamar Dipesan" value={summary.dipesan} icon={<Icon path={icons.calendar} className="w-4 h-4" />} tone="yellow" />
        <StatCard label="Kamar Terisi" value={summary.terisi} icon={<Icon path={icons.building} className="w-4 h-4" />} tone="blue" />
        <StatCard label="Total Penghuni" value={summary.totalPenghuni} icon={<Icon path={icons.users} className="w-4 h-4" />} tone="neutral" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card noPad>
          <CardHeader title="Pemesanan Terbaru" />
          <Table columns={["Nama", "Kamar", "Tanggal", "Status"]}>
            {pemesanan.length === 0 && <tr><td colSpan={4} className="px-4 py-6 text-center text-sm text-[#6b7280]">Belum ada pemesanan.</td></tr>}
            {pemesanan.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3.5 text-[#131b2e]">{r.nama}</td>
                <td className="px-4 py-3.5 text-[#131b2e]">{kamarMap[r.kamar_id]?.no || "-"}</td>
                <td className="px-4 py-3.5 text-[#131b2e]">{r.tanggal}</td>
                <td className="px-4 py-3.5"><StatusBadge status={r.status} /></td>
              </tr>
            ))}
          </Table>
        </Card>

        <Card noPad>
          <CardHeader title="Pembayaran Terkini" />
          <div className="p-4 flex flex-col gap-4">
            {pembayaran.length === 0 && <p className="text-sm text-[#6b7280] text-center py-4">Belum ada pembayaran.</p>}
            {pembayaran.map((p, i) => (
              <div key={p.id} className={cx("flex items-center justify-between", i < pembayaran.length - 1 && "pb-4 border-b border-[#eeeef4]")}>
                <div className="flex items-center gap-3">
                  <span className={cx("w-10 h-10 rounded-full flex items-center justify-center", p.status === "Lunas" ? "bg-[#dcfce7] text-[#166534]" : "bg-[#fef9c3] text-[#854d0e]")}>
                    <Icon path={icons.cash} className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[#131b2e]">Kamar {kamarMap[p.kamar_id]?.no || "-"} — {p.status}</div>
                    <div className="text-sm text-[#444651]">{p.metode} • {p.tanggal}</div>
                  </div>
                </div>
                <div className="text-sm font-semibold text-[#131b2e]">{idr(p.jumlah)}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
