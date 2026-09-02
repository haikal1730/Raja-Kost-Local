import React from "react";
import { Icon, icons } from "../icons";
import { Card, StatCard, Input, Select, Table, PageHeader } from "../ui";
import { StatusBadge } from "./DashboardAdmin";
import { api } from "../api";

const idr = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

export default function PembayaranAdminPage() {
  const [rows, setRows] = React.useState([]);
  const [kamarMap, setKamarMap] = React.useState({});
  const [penghuniMap, setPenghuniMap] = React.useState({});
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    Promise.all([api.getPembayaran(), api.getKamar(), api.getPenghuni()])
      .then(([pay, kamar, penghuni]) => {
        setRows(pay);
        setKamarMap(Object.fromEntries(kamar.map((k) => [k.id, k])));
        setPenghuniMap(Object.fromEntries(penghuni.map((p) => [p.id, p])));
      })
      .finally(() => setLoading(false));
  }, []);

  const totalBulanIni = rows.filter((p) => p.status === "Lunas").reduce((s, p) => s + p.jumlah, 0);
  const lunas = rows.filter((p) => p.status === "Lunas").length;
  const menunggu = rows.filter((p) => p.status === "Menunggu").length;

  return (
    <div>
      <PageHeader title="Pembayaran" subtitle="Pantau dan kelola seluruh transaksi pembayaran penghuni." />
      <div className="flex flex-wrap gap-4 mb-6">
        <StatCard label="Total Lunas" value={idr(totalBulanIni)} icon={<Icon path={icons.cash} className="w-4 h-4" />} tone="neutral" />
        <StatCard label="Lunas" value={lunas} icon={<Icon path={icons.check} className="w-4 h-4" />} tone="green" />
        <StatCard label="Menunggu" value={menunggu} icon={<Icon path={icons.clock} className="w-4 h-4" />} tone="yellow" />
      </div>
      <Card noPad>
        {loading ? (
          <p className="p-6 text-center text-sm text-[#6b7280]">Memuat...</p>
        ) : (
          <Table columns={["Penghuni", "Kamar", "Tanggal", "Metode", "Jumlah", "Status"]}>
            {rows.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3.5 font-medium text-[#131b2e]">{penghuniMap[p.penghuni_id]?.nama || "-"}</td>
                <td className="px-4 py-3.5 text-[#444651]">{kamarMap[p.kamar_id]?.no || "-"}</td>
                <td className="px-4 py-3.5 text-[#444651]">{p.tanggal}</td>
                <td className="px-4 py-3.5 text-[#444651]">{p.metode}</td>
                <td className="px-4 py-3.5 text-[#131b2e] font-medium">{idr(p.jumlah)}</td>
                <td className="px-4 py-3.5"><StatusBadge status={p.status} /></td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
