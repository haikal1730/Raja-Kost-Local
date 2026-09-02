import React from "react";
import { Icon, icons } from "../icons";
import { Card, CardHeader, StatCard, PageHeader } from "../ui";
import { api } from "../api";

const idr = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

export default function LaporanPage() {
  const [s, setS] = React.useState(null);
  React.useEffect(() => { api.getLaporanSummary().then(setS); }, []);
  if (!s) return <p className="text-sm text-[#6b7280]">Memuat...</p>;

  return (
    <div>
      <PageHeader title="Laporan" subtitle="Ringkasan performa Raja Kost (data langsung dari database)." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Tingkat Okupansi" value={`${s.okupansi}%`} icon={<Icon path={icons.building} className="w-4 h-4" />} tone="neutral" />
        <StatCard label="Total Pendapatan" value={idr(s.totalPendapatan)} icon={<Icon path={icons.cash} className="w-4 h-4" />} tone="green" />
        <StatCard label="Pembayaran Menunggu" value={s.pembayaranMenunggu} icon={<Icon path={icons.x} className="w-4 h-4" />} tone="yellow" />
        <StatCard label="Pemesanan Baru" value={s.pemesananBaru} icon={<Icon path={icons.calendar} className="w-4 h-4" />} tone="blue" />
      </div>
      <Card noPad>
        <CardHeader title="Rincian Kamar" />
        <div className="p-5 grid sm:grid-cols-3 gap-3 text-sm">
          <div className="border border-[#e3e3ea] rounded-lg p-4"><div className="text-[#6b7280]">Total Kamar</div><div className="text-2xl font-bold text-[#131b2e]">{s.totalKamar}</div></div>
          <div className="border border-[#e3e3ea] rounded-lg p-4"><div className="text-[#6b7280]">Terisi</div><div className="text-2xl font-bold text-[#131b2e]">{s.terisi}</div></div>
          <div className="border border-[#e3e3ea] rounded-lg p-4"><div className="text-[#6b7280]">Kosong</div><div className="text-2xl font-bold text-[#131b2e]">{s.kosong}</div></div>
        </div>
      </Card>
    </div>
  );
}
