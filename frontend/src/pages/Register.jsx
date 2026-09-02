import React from "react";
import { Icon, icons } from "../icons";
import { Input, Label, Button } from "../ui";
import { api } from "../api";

export default function RegisterPage({ onRegistered, onBackToLogin }) {
  const [form, setForm] = React.useState({ nama: "", username: "", telp: "", password: "", confirm: "" });
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.nama.trim() || !form.username.trim() || !form.password) {
      setError("Nama, username, dan password wajib diisi.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }
    setLoading(true);
    try {
      const user = await api.register({
        nama: form.nama.trim(),
        username: form.username.trim(),
        password: form.password,
        telp: form.telp.trim(),
      });
      onRegistered(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-[#faf8ff] relative overflow-hidden">
      <div className="absolute -top-8 -left-32 w-[640px] h-[165px] bg-[rgba(220,225,255,0.5)] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -bottom-8 -right-32 w-[768px] h-[198px] bg-[rgba(218,226,253,0.6)] blur-3xl rounded-full pointer-events-none" />

      <form onSubmit={submit} className="relative bg-white border border-[#e3e3ea] shadow-[0_4px_6px_rgba(0,0,0,0.05),0_1px_1px_rgba(0,0,0,0.03)] rounded-xl p-10 w-full max-w-[440px]">
        <div className="flex flex-col items-center pb-8">
          <div className="w-16 h-16 rounded-2xl bg-[#eaedff] border border-[#c5c5d3]/40 flex items-center justify-center mb-6">
            <Icon path={icons.building} className="w-7 h-7 text-[#00236f]" strokeWidth={1.6} />
          </div>
          <h1 className="text-2xl font-bold text-[#00236f] tracking-tight">Daftar Akun Penghuni</h1>
          <p className="text-[#444651] text-center mt-2 max-w-[300px]">Buat akun untuk mencari & memesan kamar di Raja Kost</p>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <Label>Nama Lengkap</Label>
            <Input icon={<Icon path={icons.user} className="w-4 h-4" />} placeholder="Nama kamu"
              value={form.nama} onChange={set("nama")} />
          </div>
          <div>
            <Label>Username</Label>
            <Input placeholder="Buat username" value={form.username} onChange={set("username")} />
          </div>
          <div>
            <Label>No. Telepon (opsional)</Label>
            <Input placeholder="08xx-xxxx-xxxx" value={form.telp} onChange={set("telp")} />
          </div>
          <div>
            <Label>Password</Label>
            <Input icon={<Icon path={icons.lock} className="w-4 h-4" />} type="password" placeholder="Minimal 4 karakter"
              value={form.password} onChange={set("password")} />
          </div>
          <div>
            <Label>Konfirmasi Password</Label>
            <Input icon={<Icon path={icons.lock} className="w-4 h-4" />} type="password" placeholder="Ulangi password"
              value={form.confirm} onChange={set("confirm")} />
          </div>

          {error && <p className="text-xs text-[#dc2626]">{error}</p>}

          <Button type="submit" disabled={loading} className="w-full mt-1">
            {loading ? "Memproses..." : "Daftar & Masuk"}
          </Button>
          <p className="text-xs text-center text-[#9096a2]">
            Sudah punya akun?{" "}
            <button type="button" onClick={onBackToLogin} className="text-[#00236f] font-semibold">Masuk di sini</button>
          </p>
        </div>
      </form>
    </div>
  );
}
