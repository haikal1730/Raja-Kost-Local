import React from "react";
import { Icon, icons } from "../icons";
import { cx, Input, Label, Button } from "../ui";
import { api } from "../api";

export default function LoginPage({ onLogin, onGoRegister, onGoForgotPassword }) {
  const [showPass, setShowPass] = React.useState(false);
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) {
      setError("Masukkan username dan password.");
      return;
    }
    setLoading(true);
    try {
      const user = await api.login(username.trim(), password);
      onLogin(user);
    } catch (err) {
      setError(err.message.includes("fetch") ? "Tidak bisa terhubung ke server. Pastikan backend (npm run dev) sedang berjalan di port 3001." : err.message);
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
          <h1 className="text-[36px] leading-[1.1] font-bold text-[#00236f] tracking-tight">Raja Kost</h1>
          <p className="text-[#444651] text-center mt-2 max-w-[280px]">Sistem Informasi Manajemen Raja Kost</p>
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <Label>Username</Label>
            <Input icon={<Icon path={icons.user} className="w-4 h-4" />} placeholder="admin / owner / budi"
              value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div>
            <Label>Password</Label>
            <div className="relative">
              <Input icon={<Icon path={icons.lock} className="w-4 h-4" />} type={showPass ? "text" : "password"} placeholder="••••••••"
                value={password} onChange={(e) => setPassword(e.target.value)} />
              <button type="button" onClick={() => setShowPass((s) => !s)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9096a2]">
                <Icon path={showPass ? icons.eyeOff : icons.eye} className="w-4 h-4" />
              </button>
            </div>
          </div>

          {error && <p className="text-xs text-[#dc2626]">{error}</p>}

          <div className="flex justify-end -mt-2">
            <button type="button" onClick={onGoForgotPassword} className="text-sm text-[#00236f] font-semibold hover:underline">
              Lupa Password?
            </button>
          </div>
          <Button type="submit" disabled={loading} className="w-full mt-1" icon={<Icon path={icons.arrowRight} className="w-3.5 h-3.5" />}>
            {loading ? "Memproses..." : "Masuk"}
          </Button>
          <p className="text-xs text-center text-[#9096a2]">
            Demo: <b>admin</b>/admin123 · <b>owner</b>/owner123 · <b>budi</b>/budi123
          </p>
          <p className="text-sm text-center text-[#444651]">
            Belum punya akun?{" "}
            <button type="button" onClick={onGoRegister} className="text-[#00236f] font-semibold">Daftar sebagai penghuni</button>
          </p>
        </div>
      </form>
    </div>
  );
}
