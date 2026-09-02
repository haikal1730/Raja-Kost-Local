import React from "react";
import { cx, Card, Button, Table, PageHeader } from "../ui";
import { StatusBadge } from "./DashboardAdmin";
import { api } from "../api";

export default function PemesananPage() {
  const [rows, setRows] = React.useState([]);
  const [kamarMap, setKamarMap] = React.useState({});
  const [tab, setTab] = React.useState("Semua");
  const [loading, setLoading] = React.useState(true);
  const tabs = ["Semua", "Menunggu", "Dikonfirmasi", "Dibatalkan"];

  const load = () =>
    Promise.all([api.getPemesanan(), api.getKamar()]).then(([p, k]) => {
      setRows(p);
      setKamarMap(Object.fromEntries(k.map((x) => [x.id, x])));
    }).finally(() => setLoading(false));
  React.useEffect(() => { load(); }, []);

  const act = async (id, status) => {
    await api.updatePemesananStatus(id, status);
    load();
  };

  const filtered = tab === "Semua" ? rows : rows.filter((p) => p.status === tab);

  return (
    <div>
      <PageHeader title="Pemesanan Kamar" subtitle="Tinjau dan konfirmasi pemesanan kamar masuk." />
      <div className="flex gap-2 mb-4 border-b border-[#e3e3ea]">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={cx("px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px", tab === t ? "border-[#1e3a8a] text-[#1e3a8a]" : "border-transparent text-[#6b7280]")}>
            {t}
          </button>
        ))}
      </div>
      <Card noPad>
        {loading ? (
          <p className="p-6 text-center text-sm text-[#6b7280]">Memuat...</p>
        ) : (
          <Table columns={["Nama", "Kamar", "Tgl Pemesanan", "Durasi", "Status", ""]}>
            {filtered.length === 0 && <tr><td colSpan={6} className="px-4 py-6 text-center text-sm text-[#6b7280]">Tidak ada data.</td></tr>}
            {filtered.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3.5 font-medium text-[#131b2e]">{p.nama}</td>
                <td className="px-4 py-3.5 text-[#444651]">{kamarMap[p.kamar_id]?.no} - {kamarMap[p.kamar_id]?.tipe}</td>
                <td className="px-4 py-3.5 text-[#444651]">{p.tanggal}</td>
                <td className="px-4 py-3.5 text-[#444651]">{p.durasi}</td>
                <td className="px-4 py-3.5"><StatusBadge status={p.status} /></td>
                <td className="px-4 py-3.5">
                  {p.status === "Menunggu" ? (
                    <div className="flex gap-2 justify-end">
                      <Button size="sm" variant="outline" onClick={() => act(p.id, "Dibatalkan")}>Tolak</Button>
                      <Button size="sm" onClick={() => act(p.id, "Dikonfirmasi")}>Konfirmasi</Button>
                    </div>
                  ) : <div className="text-right text-xs text-[#9096a2]">Selesai diproses</div>}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
