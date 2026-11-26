import React from "react";
import { Icon, icons } from "../icons";
import { Input, Label, Button } from "../ui";
import { api } from "../api";

export default function ForgotPasswordPage({ onBackToLogin }) {
  const [username, setUsername] = React.useState("");
  const [telp, setTelp] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!username.trim() || !telp.trim() || !newPassword || !confirmPassword) {
      setError("Semua kolom wajib diisi.");
      return;
    }
    if (newPassword.length < 4) {
      setError("Password baru minimal 4 karakter.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Konfirmasi password tidak sama.");
      return;
    }
    setLoading(true);
    try {
      const result = await api.forgotPassword({ username: username.trim(), telp: telp.trim(), newPassword });
      setSuccess(result.message || "Password berhasil diubah. Silakan login kembali.");
      setUsername("");
      setTelp("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message || "Reset password gagal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#faf8ff] relative overflow-hidden">
      <div className="absolute -top-8 -left-32 w-[640px] h-[165px] bg-[rgba(220,225,255,0.5)] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -bottom-8 -right-32 w-[768px] h-[198px] bg-[rgba(218,226,253,0.6)] blur-3xl rounded-full pointer-events-none" />
      <form onSubmit={submit} className="relative bg-white border border-[#e3e3ea] shadow-[0_4px_6px_rgba(0,0,0,0.05),0_1px_1px_rgba(0,0,0,0.03)] rounded-xl p-8 sm:p-10 w-full max-w-[440px]">
        <div className="flex flex-col items-center pb-7">
          <div className="w-14 h-14 rounded-2xl bg-[#eaedff] border border-[#c5c5d3]/40 flex items-center justify-center mb-5">
            <Icon path={icons.lock} className="w-6 h-6 text-[#00236f]" strokeWidth={1.6} />
          </div>
          <h1 className="text-3xl font-bold text-[#00236f] tracking-tight">Lupa Password?</h1>
          <p className="text-[#444651] text-sm text-center mt-2">Verifikasi akun dengan username dan nomor telepon terdaftar.</p>
        </div>
        <div className="flex flex-col gap-4">
          <div><Label>Username</Label><Input placeholder="Masukkan username" value={username} onChange={(e) => setUsername(e.target.value)} /></div>
          <div><Label>Nomor telepon terdaftar</Label><Input type="tel" placeholder="Contoh: 081234567890" value={telp} onChange={(e) => setTelp(e.target.value)} /></div>
          <div><Label>Password baru</Label><Input type="password" placeholder="Minimal 4 karakter" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} /></div>
          <div><Label>Konfirmasi password baru</Label><Input type="password" placeholder="Ulangi password baru" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} /></div>
          {error && <p className="text-xs text-[#dc2626]">{error}</p>}
          {success && <p className="text-xs text-[#15803d]">{success}</p>}
          <Button type="submit" disabled={loading} className="w-full mt-1">{loading ? "Memproses..." : "Ubah Password"}</Button>
          <p className="text-sm text-center text-[#444651]">
            Ingat password? <button type="button" onClick={onBackToLogin} className="text-[#00236f] font-semibold">Kembali ke Login</button>
          </p>
          <p className="text-xs text-center text-[#9096a2]">Mode lokal/demo: reset menggunakan username dan nomor telepon, tanpa email atau OTP.</p>
        </div>
      </form>
    </div>
  );
}
