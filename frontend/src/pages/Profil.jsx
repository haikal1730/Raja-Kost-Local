import React from "react";
import { Card, Button, Input, Label, PageHeader } from "../ui";

const roleName = { admin: "Administrator", owner: "Pemilik Kost", penghuni: "Penghuni" };

export default function ProfilPage({ user }) {
  return (
    <div>
      <PageHeader title="Profil Akun" subtitle="Kelola informasi data diri dan pengaturan akun Anda." />
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 flex flex-col items-center text-center">
          <span className="w-24 h-24 rounded-full bg-[#dce1ff] text-[#1e3a8a] text-2xl font-bold flex items-center justify-center mb-4">
            {user.nama.slice(0, 2).toUpperCase()}
          </span>
          <h3 className="font-semibold text-[#131b2e] text-lg">{user.nama}</h3>
          <p className="text-sm text-[#6b7280]">{roleName[user.role]}</p>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="font-semibold text-[#131b2e] mb-4">Informasi Akun</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><Label>Nama Lengkap</Label><Input defaultValue={user.nama} disabled /></div>
            <div><Label>Username</Label><Input defaultValue={user.username} disabled /></div>
            <div><Label>Role</Label><Input defaultValue={roleName[user.role]} disabled /></div>
          </div>
          <p className="text-xs text-[#9096a2] mt-4">Untuk mengubah data akun, hubungi admin (fitur edit profil dapat ditambahkan sesuai kebutuhan).</p>
        </Card>
      </div>
    </div>
  );
}
