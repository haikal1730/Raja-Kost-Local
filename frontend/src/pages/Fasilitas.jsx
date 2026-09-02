import React from "react";
import { Icon, icons } from "../icons";
import { Card, Button, Input, PageHeader, Label } from "../ui";
import { api } from "../api";

const emptyForm = { icon: "wifi", title: "", desc: "" };

export default function FasilitasPage() {
  const [rows, setRows] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [showForm, setShowForm] = React.useState(false);
  const [form, setForm] = React.useState(emptyForm);

  const load = () => api.getFasilitas().then(setRows).finally(() => setLoading(false));
  React.useEffect(() => { load(); }, []);

  const save = async (e) => {
    e.preventDefault();
    await api.createFasilitas(form);
    setForm(emptyForm);
    setShowForm(false);
    load();
  };

  const remove = async (id) => {
    if (!confirm("Hapus fasilitas ini?")) return;
    await api.deleteFasilitas(id);
    load();
  };

  return (
    <div>
      <PageHeader title="Fasilitas" subtitle="Kelola fasilitas yang tersedia di Raja Kost."
        action={<Button icon={<Icon path={icons.plus} className="w-4 h-4" />} onClick={() => setShowForm((s) => !s)}>Tambah Fasilitas</Button>} />

      {showForm && (
        <Card className="mb-6">
          <form onSubmit={save} className="grid sm:grid-cols-3 gap-3 items-end">
            <div><Label>Judul</Label><Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div className="sm:col-span-2"><Label>Deskripsi</Label><Input required value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} /></div>
            <div className="sm:col-span-3 flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Batal</Button>
              <Button type="submit">Simpan</Button>
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <p className="text-sm text-[#6b7280]">Memuat...</p>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {rows.map((f) => (
            <Card key={f.id} className="flex items-start gap-4">
              <span className="w-12 h-12 rounded-full bg-[#f2f3ff] text-[#1e3a8a] flex items-center justify-center shrink-0">
                <Icon path={icons[f.icon] || icons.wifi} className="w-5 h-5" />
              </span>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-[#131b2e]">{f.title}</h3>
                  <button className="p-1 text-[#6b7280] hover:text-[#dc2626]" onClick={() => remove(f.id)}><Icon path={icons.trash} className="w-4 h-4" /></button>
                </div>
                <p className="text-sm text-[#444651] mt-1">{f.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
