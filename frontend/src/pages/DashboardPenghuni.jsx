import React from "react";
import { Icon, icons } from "../icons";
import { Card, Badge, PageHeader } from "../ui";
import { api } from "../api";

export default function DashboardPenghuniPage({ user, go, booking }) {
  const [kamar, setKamar] = React.useState(null);
  const [tagihan, setTagihan] = React.useState(null);

  React.useEffect(() => {
    if (!user.penghuni_id) return;
    Promise.all([api.getKamar(), api.getPembayaran()]).then(([kamarList, pay]) => {
      setKamar(kamarList.find((k) => k.penghuni_id === user.penghuni_id) || null);
      const mine = pay.filter((p) => p.penghuni_id === user.penghuni_id);
      setTagihan(mine[mine.length - 1] || null);
    });
  }, [user]);

  return (
    <div>
      <PageHeader title={`Selamat Datang, ${user.nama}!`} subtitle="Berikut adalah ringkasan status kost Anda saat ini." />
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <div className="text-xs font-semibold text-[#444651] tracking-wide uppercase">Kamar Saat Ini</div>
          <div className="text-3xl font-bold text-[#00236f] mt-2">{kamar ? kamar.no : "-"}</div>
          <div className="text-sm text-[#6b7280] mt-1">{kamar ? `Tipe ${kamar.tipe} · Lt. ${kamar.lantai}` : "Belum ada kamar aktif"}</div>
        </Card>
        <Card>
          <div className="text-xs font-semibold text-[#444651] tracking-wide uppercase">Status Pemesanan</div>
          {booking ? (
            <>
              <div className="text-lg font-bold text-[#131b2e] mt-2">Kamar {booking.kamarNo}</div>
              <div className="text-sm text-[#6b7280] mt-1">{booking.durasi} · mulai {booking.tanggal} · <Badge tone="warning">Menunggu Konfirmasi</Badge></div>
            </>
          ) : (
            <>
              <div className="text-lg font-bold text-[#131b2e] mt-2">Tidak ada aktif</div>
              <div className="text-sm text-[#6b7280] mt-1">Anda tidak memiliki pemesanan tertunda.</div>
            </>
          )}
        </Card>
        <Card>
          <div className="text-xs font-semibold text-[#444651] tracking-wide uppercase">Status Tagihan</div>
          <div className="text-lg font-bold mt-2"><Badge tone={tagihan?.status === "Lunas" ? "success" : "warning"}>{tagihan ? tagihan.status : "Belum ada"}</Badge></div>
          <div className="text-sm text-[#6b7280] mt-1">{tagihan ? `Terakhir: ${tagihan.tanggal}` : "-"}</div>
        </Card>
      </div>

      <h3 className="text-lg font-semibold text-[#131b2e] mb-3">Aksi Cepat</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="flex items-start gap-4 cursor-pointer hover:border-[#1e3a8a]" onClick={() => go("cari-kamar")}>
          <span className="w-11 h-11 rounded-full bg-[#f2f3ff] text-[#1e3a8a] flex items-center justify-center shrink-0"><Icon path={icons.search} className="w-5 h-5" /></span>
          <div>
            <h4 className="font-semibold text-[#131b2e]">Cari Kamar Lain</h4>
            <p className="text-sm text-[#444651] mt-1">Jelajahi ketersediaan kamar untuk pindah atau referensi teman.</p>
          </div>
        </Card>
        <Card className="flex items-start gap-4 cursor-pointer hover:border-[#1e3a8a]" onClick={() => go("pembayaran-saya")}>
          <span className="w-11 h-11 rounded-full bg-[#f2f3ff] text-[#1e3a8a] flex items-center justify-center shrink-0"><Icon path={icons.receipt} className="w-5 h-5" /></span>
          <div>
            <h4 className="font-semibold text-[#131b2e]">Riwayat Pembayaran</h4>
            <p className="text-sm text-[#444651] mt-1">Lihat detail dan riwayat pembayaran bulan-bulan sebelumnya.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
