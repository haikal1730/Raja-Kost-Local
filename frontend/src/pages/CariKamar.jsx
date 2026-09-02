import React from "react";
import { Icon, icons } from "../icons";
import { Card, Badge, Button, Input, Select, Label, PageHeader } from "../ui";
import { api } from "../api";

function RoomCard({ r, onPesan }) {
  return (
    <Card noPad className="overflow-hidden">
      {r.gambar ? (
        <img
          src={r.gambar}
          alt={`Kamar ${r.no}`}
          className="h-32 w-full object-cover"
          onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
        />
      ) : null}
      <div
        className="h-32 bg-gradient-to-br from-[#dce1ff] to-[#f2f3ff] items-center justify-center"
        style={{ display: r.gambar ? "none" : "flex" }}
      >
        <Icon path={icons.bed} className="w-10 h-10 text-[#1e3a8a]/40" strokeWidth={1.3} />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-[#131b2e]">Kamar {r.no}</h3>
          <Badge tone={r.status === "Kosong" ? "success" : "warning"}>{r.status}</Badge>
        </div>
        <p className="text-sm text-[#444651] mt-0.5">Tipe {r.tipe} · Lt. {r.lantai}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {(r.fasilitas || []).map((f) => <span key={f} className="text-xs bg-[#f6f6fb] text-[#444651] px-2 py-1 rounded-md">{f}</span>)}
        </div>
        <div className="flex items-center justify-between mt-4">
          <div>
            <div className="text-lg font-bold text-[#00236f]">Rp {Number(r.harga).toLocaleString("id-ID")}</div>
            <div className="text-xs text-[#6b7280]">per bulan</div>
          </div>
          <Button size="sm" disabled={r.status !== "Kosong"} onClick={() => onPesan(r)}>
            {r.status === "Dipesan" ? "Menunggu" : r.status === "Kosong" ? "Pesan" : "Tidak Tersedia"}
          </Button>
        </div>
      </div>
    </Card>
  );
}

function PesanModal({ room, onClose, onConfirm, submitting }) {
  const [durasi, setDurasi] = React.useState("6 bulan");
  const [tanggal, setTanggal] = React.useState("");
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <Card className="relative w-full max-w-md">
        <h3 className="text-lg font-semibold text-[#131b2e] mb-1">Konfirmasi Pemesanan</h3>
        <p className="text-sm text-[#444651] mb-4">Kamar {room.no} · Tipe {room.tipe} · Rp {Number(room.harga).toLocaleString("id-ID")}/bulan</p>
        <div className="flex flex-col gap-4">
          <div>
            <Label>Tanggal Mulai Sewa</Label>
            <Input type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} />
          </div>
          <div>
            <Label>Durasi Sewa</Label>
            <Select className="w-full" value={durasi} onChange={(e) => setDurasi(e.target.value)}>
              <option>3 bulan</option><option>6 bulan</option><option>12 bulan</option>
            </Select>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <Button variant="outline" onClick={onClose} disabled={submitting}>Batal</Button>
          <Button disabled={submitting || !tanggal} onClick={() => onConfirm({ tanggal, durasi })}>
            {submitting ? "Mengirim..." : "Kirim Pemesanan"}
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default function CariKamarPage({ user, booking, onBook }) {
  const [rooms, setRooms] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [confirmingRoom, setConfirmingRoom] = React.useState(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [successMsg, setSuccessMsg] = React.useState("");
  const [errorMsg, setErrorMsg] = React.useState("");

  const load = () => api.getKamar().then(setRooms).finally(() => setLoading(false));
  React.useEffect(() => { load(); }, []);

  const handleConfirm = async ({ tanggal, durasi }) => {
    setSubmitting(true);
    setErrorMsg("");
    try {
      const created = await api.createPemesanan({
        nama: user.nama,
        kamar_id: confirmingRoom.id,
        tanggal,
        durasi,
        user_id: user.id,
      });
      onBook({ ...created, kamarNo: confirmingRoom.no });
      setConfirmingRoom(null);
      setSuccessMsg(`Pemesanan Kamar ${confirmingRoom.no} tersimpan di database! Menunggu konfirmasi admin.`);
      setTimeout(() => setSuccessMsg(""), 6000);
      load();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader title="Cari Kamar" subtitle="Jelajahi kamar yang tersedia di Raja Kost." />

      {successMsg && (
        <div className="mb-4 flex items-center gap-2 bg-[#dcfce7] text-[#166534] text-sm font-medium px-4 py-3 rounded-lg">
          <Icon path={icons.checkCircle} className="w-4 h-4 shrink-0" />{successMsg}
        </div>
      )}
      {errorMsg && (
        <div className="mb-4 flex items-center gap-2 bg-[#fee2e2] text-[#991b1b] text-sm font-medium px-4 py-3 rounded-lg">
          <Icon path={icons.x} className="w-4 h-4 shrink-0" />{errorMsg}
        </div>
      )}
      {booking && !successMsg && (
        <div className="mb-4 flex items-center gap-2 bg-[#f2f3ff] text-[#00236f] text-sm font-medium px-4 py-3 rounded-lg">
          <Icon path={icons.info} className="w-4 h-4 shrink-0" />
          Kamu sudah memesan Kamar {booking.kamarNo}, status: {booking.status}.
        </div>
      )}

      {loading ? (
        <p className="text-sm text-[#6b7280]">Memuat...</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rooms.map((r) => <RoomCard key={r.id} r={r} onPesan={setConfirmingRoom} />)}
        </div>
      )}

      {confirmingRoom && (
        <PesanModal room={confirmingRoom} submitting={submitting} onClose={() => setConfirmingRoom(null)} onConfirm={handleConfirm} />
      )}
    </div>
  );
}
