import React from "react";
import { Icon, icons } from "../icons";
import { Card, Badge, Button, Input, Select, Table, PageHeader, Label } from "../ui";
import { api } from "../api";

const statusTone = { Terisi: "info", Kosong: "success", Dipesan: "warning", Perbaikan: "gray" };
const emptyForm = { no: "", tipe: "Standar", lantai: "1", harga: "", status: "Kosong", gambar: "" };

export default function DataKamarPage() {
  const [rows, setRows] = React.useState([]);
  const [q, setQ] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [showForm, setShowForm] = React.useState(false);
  const [editing, setEditing] = React.useState(null);
  const [form, setForm] = React.useState(emptyForm);

  const load = () => api.getKamar().then(setRows).finally(() => setLoading(false));
  React.useEffect(() => { load(); }, []);

  const openAdd = () => { setForm(emptyForm); setEditing(null); setShowForm(true); };
  const openEdit = (k) => { setForm({ no: k.no, tipe: k.tipe, lantai: k.lantai, harga: k.harga, status: k.status, gambar: k.gambar || "" }); setEditing(k.id); setShowForm(true); };

  const save = async (e) => {
    e.preventDefault();
    const body = { ...form, harga: Number(form.harga) };
    if (editing) await api.updateKamar(editing, body);
    else await api.createKamar(body);
    setShowForm(false);
    load();
  };

  const remove = async (id) => {
    if (!confirm("Hapus kamar ini?")) return;
    await api.deleteKamar(id);
    load();
  };

  const filtered = rows.filter((k) => k.no.includes(q) || k.tipe.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <PageHeader title="Data Kamar" subtitle="Kelola daftar kamar, tipe, harga, dan status hunian."
        action={<Button icon={<Icon path={icons.plus} className="w-4 h-4" />} onClick={openAdd}>Tambah Kamar</Button>} />

      {showForm && (
        <Card className="mb-6">
          <form onSubmit={save} className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div><Label>No. Kamar</Label><Input required value={form.no} onChange={(e) => setForm({ ...form, no: e.target.value })} /></div>
            <div><Label>Tipe</Label>
              <Select className="w-full" value={form.tipe} onChange={(e) => setForm({ ...form, tipe: e.target.value })}>
                <option>Standar</option><option>Deluxe</option><option>Premium</option>
              </Select>
            </div>
            <div><Label>Lantai</Label><Input required value={form.lantai} onChange={(e) => setForm({ ...form, lantai: e.target.value })} /></div>
            <div><Label>Harga/Bulan</Label><Input required type="number" value={form.harga} onChange={(e) => setForm({ ...form, harga: e.target.value })} /></div>
            <div><Label>Status</Label>
              <Select className="w-full" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option>Kosong</option><option>Terisi</option><option>Dipesan</option><option>Perbaikan</option>
              </Select>
            </div>
            <div className="sm:col-span-2 lg:col-span-5">
              <Label>URL Gambar Kamar</Label>
              <Input
                placeholder="https://contoh.com/foto-kamar.jpg"
                value={form.gambar}
                onChange={(e) => setForm({ ...form, gambar: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-5 flex justify-end gap-2 mt-2">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Batal</Button>
              <Button type="submit">{editing ? "Simpan Perubahan" : "Tambah Kamar"}</Button>
            </div>
          </form>
        </Card>
      )}

      <Card noPad>
        <div className="p-4 border-b border-[#e3e3ea]">
          <Input icon={<Icon path={icons.search} className="w-4 h-4" />} placeholder="Cari nomor kamar..." value={q} onChange={(e) => setQ(e.target.value)} className="max-w-sm" />
        </div>
        {loading ? (
          <p className="p-6 text-center text-sm text-[#6b7280]">Memuat...</p>
        ) : (
          <Table columns={["No. Kamar", "Tipe", "Lantai", "Harga/Bulan", "Status", ""]}>
            {filtered.map((k) => (
              <tr key={k.id}>
                <td className="px-4 py-3.5 font-semibold text-[#131b2e]">{k.no}</td>
                <td className="px-4 py-3.5 text-[#444651]">{k.tipe}</td>
                <td className="px-4 py-3.5 text-[#444651]">{k.lantai}</td>
                <td className="px-4 py-3.5 text-[#131b2e]">Rp {Number(k.harga).toLocaleString("id-ID")}</td>
                <td className="px-4 py-3.5"><Badge tone={statusTone[k.status]}>{k.status}</Badge></td>
                <td className="px-4 py-3.5">
                  <div className="flex gap-2 justify-end">
                    <button className="p-1.5 text-[#6b7280] hover:text-[#00236f]" onClick={() => openEdit(k)}><Icon path={icons.edit} className="w-4 h-4" /></button>
                    <button className="p-1.5 text-[#6b7280] hover:text-[#dc2626]" onClick={() => remove(k.id)}><Icon path={icons.trash} className="w-4 h-4" /></button>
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
