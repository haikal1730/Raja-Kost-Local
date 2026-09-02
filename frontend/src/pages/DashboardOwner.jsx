import React from "react";
import { Icon, icons } from "../icons";
import { Card, CardHeader, StatCard, Table, Avatar, Badge, PageHeader } from "../ui";
import { api } from "../api";

const idr = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

export default function DashboardOwnerPage() {
  const [s, setS] = React.useState(null);
  const [kamar, setKamar] = React.useState([]);
  const [pembayaran, setPembayaran] = React.useState([]);
  const [penghuniMap, setPenghuniMap] = React.useState({});

  React.useEffect(() => {
    Promise.all([api.getLaporanSummary(), api.getKamar(), api.getPembayaran(), api.getPenghuni()])
      .then(([summary, k, p, penghuni]) => {
        setS(summary);
        setKamar(k);
        setPembayaran(p.slice(-5).reverse());
        setPenghuniMap(Object.fromEntries(penghuni.map((x) => [x.id, x])));
      });
  }, []);

  if (!s) return <p className="text-sm text-[#6b7280]">Memuat...</p>;
  const kosongList = kamar.filter((k) => k.status !== "Terisi");

  return (
    <div>
      <PageHeader title="Dashboard Owner" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Kamar" value={s.totalKamar} sub={`${s.terisi} Terisi · ${s.kosong} Kosong`} icon={<Icon path={icons.bed} className="w-4 h-4" />} />
        <StatCard label="Total Penghuni" value={s.totalPenghuni} icon={<Icon path={icons.users} className="w-4 h-4" />} />
        <div className="sm:col-span-2 rounded-xl p-5 text-white" style={{ background: "linear-gradient(160deg,#1e3a8a,#00236f)" }}>
          <div className="text-sm text-white/80 font-semibold">Total Pendapatan (Lunas)</div>
          <div className="text-3xl font-bold mt-1">{idr(s.totalPendapatan)}</div>
          <div className="text-sm text-white/90 mt-4">Okupansi saat ini: {s.okupansi}%</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <Card noPad className="lg:col-span-2">
          <CardHeader title="Status Kamar" />
          <div className="p-2 flex flex-col max-h-80 overflow-y-auto">
            {kamar.map((k) => (
              <div key={k.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-[#f6f6fb]">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded bg-[#dae2fd] text-[#00236f] font-bold text-sm flex items-center justify-center">{k.no}</span>
                  <div>
                    <div className="text-sm font-semibold text-[#131b2e]">Tipe {k.tipe}</div>
                    <div className="text-sm text-[#444651]">Lt. {k.lantai}</div>
                  </div>
                </div>
                <Badge tone={k.status === "Terisi" ? "info" : k.status === "Kosong" ? "gray" : "warning"}>{k.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card noPad>
          <CardHeader title="Pembayaran Terbaru" />
          <div className="p-2 flex flex-col">
            {pembayaran.map((p) => (
              <div key={p.id} className="flex items-center justify-between p-3">
                <div className="flex items-center gap-3">
                  <Avatar initials={(penghuniMap[p.penghuni_id]?.nama || "??").split(" ").map((n) => n[0]).join("").slice(0, 2)} />
                  <span className="text-sm font-medium text-[#131b2e]">{penghuniMap[p.penghuni_id]?.nama}</span>
                </div>
                <Badge tone={p.status === "Lunas" ? "success" : "warning"}>{p.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
