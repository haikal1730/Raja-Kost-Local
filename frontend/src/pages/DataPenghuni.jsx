import React from "react";
import { Icon, icons } from "../icons";
import { Card, Badge, Button, Input, Table, PageHeader, Avatar } from "../ui";
import { api } from "../api";

const pStatusTone = { Aktif: "success", Menunggu: "warning", Keluar: "gray" };

export default function DataPenghuniPage() {
  const [rows, setRows] = React.useState([]);
  const [kamarMap, setKamarMap] = React.useState({});
  const [q, setQ] = React.useState("");
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    Promise.all([api.getPenghuni(), api.getKamar()])
      .then(([p, k]) => { setRows(p); setKamarMap(Object.fromEntries(k.map((x) => [x.id, x]))); })
      .finally(() => setLoading(false));
  }, []);

  const remove = async (id) => {
    if (!confirm("Hapus data penghuni ini?")) return;
    await api.deletePenghuni(id);
    setRows((r) => r.filter((x) => x.id !== id));
  };

  const filtered = rows.filter((p) => p.nama.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHeader title="Data Penghuni" subtitle="Kelola data diri dan status tinggal penghuni kost." />
      <Card noPad>
        <div className="p-4 border-b border-[#e3e3ea]">
          <Input icon={<Icon path={icons.search} className="w-4 h-4" />} placeholder="Cari nama penghuni..." value={q} onChange={(e) => setQ(e.target.value)} className="max-w-sm" />
        </div>
        {loading ? (
          <p className="p-6 text-center text-sm text-[#6b7280]">Memuat...</p>
        ) : (
          <Table columns={["Nama", "Kamar", "No. Telepon", "Tgl Masuk", "Status", ""]}>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <Avatar initials={p.nama.split(" ").map((n) => n[0]).join("").slice(0, 2)} />
                    <span className="font-medium text-[#131b2e]">{p.nama}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-[#444651]">{kamarMap[p.kamar_id]?.no || "-"}</td>
                <td className="px-4 py-3.5 text-[#444651]">{p.telp}</td>
                <td className="px-4 py-3.5 text-[#444651]">{p.tgl_masuk}</td>
                <td className="px-4 py-3.5"><Badge tone={pStatusTone[p.status]}>{p.status}</Badge></td>
                <td className="px-4 py-3.5">
                  <div className="flex gap-2 justify-end">
                    <button className="p-1.5 text-[#6b7280] hover:text-[#dc2626]" onClick={() => remove(p.id)}><Icon path={icons.trash} className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </div>
  );
}
