import React from "react";
import { Icon, icons } from "../icons";
import { Card, CardHeader, Badge, Button, Table, PageHeader } from "../ui";
import { api } from "../api";

const idr = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

export default function PembayaranPenghuniPage({ user }) {
  const [rows, setRows] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    api.getPembayaran().then((all) => {
      setRows(all.filter((p) => p.penghuni_id === user.penghuni_id));
    }).finally(() => setLoading(false));
  }, [user]);

  const belumLunas = rows.find((r) => r.status !== "Lunas");

  return (
    <div>
      <PageHeader title="Riwayat Pembayaran" subtitle="Kelola tagihan dan lihat riwayat transaksi Anda." />

      {belumLunas && (
        <Card className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{ background: "linear-gradient(160deg,#1e3a8a,#00236f)" }}>
          <div>
            <div className="text-sm text-white/80 font-semibold">Tagihan Tertunda</div>
            <div className="text-3xl font-bold text-white mt-1">{idr(belumLunas.jumlah)}</div>
            <div className="text-sm text-white/80 mt-1">{belumLunas.tanggal} · {belumLunas.status}</div>
          </div>
        </Card>
      )}

      <Card noPad>
        <CardHeader title="Riwayat Transaksi" />
        {loading ? (
          <p className="p-6 text-center text-sm text-[#6b7280]">Memuat...</p>
        ) : rows.length === 0 ? (
          <p className="p-6 text-center text-sm text-[#6b7280]">Belum ada riwayat pembayaran.</p>
        ) : (
          <Table columns={["Tanggal", "Metode", "Jumlah", "Status"]}>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-3.5 text-[#444651]">{r.tanggal}</td>
                <td className="px-4 py-3.5 text-[#444651]">{r.metode}</td>
                <td className="px-4 py-3.5 text-[#131b2e] font-medium">{idr(r.jumlah)}</td>
                <td className="px-4 py-3.5"><Badge tone={r.status === "Lunas" ? "success" : "warning"}>{r.status}</Badge></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
