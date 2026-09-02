import React from "react";
import { Icon, icons } from "./icons";
import { cx, Input } from "./ui";

// ---------- Navigation config per role ----------
export const NAV = {
  admin: [
    { key: "dashboard", label: "Dashboard", icon: "grid" },
    { key: "kamar", label: "Kamar", icon: "bed" },
    { key: "penghuni", label: "Penghuni", icon: "users" },
    { key: "fasilitas", label: "Fasilitas", icon: "wrench" },
    { key: "pemesanan", label: "Pemesanan", icon: "calendar" },
    { key: "pembayaran", label: "Pembayaran", icon: "card" },
    { key: "laporan", label: "Laporan", icon: "chart" },
    { key: "akun", label: "Akun", icon: "user" },
  ],
  owner: [
    { key: "dashboard", label: "Dashboard", icon: "grid" },
    { key: "kamar", label: "Kamar", icon: "bed" },
    { key: "penghuni", label: "Penghuni", icon: "users" },
    { key: "laporan", label: "Laporan", icon: "chart" },
    { key: "akun", label: "Akun", icon: "user" },
  ],
  penghuni: [
    { key: "dashboard", label: "Dashboard", icon: "grid" },
    { key: "cari-kamar", label: "Cari Kamar", icon: "search" },
    { key: "pembayaran-saya", label: "Pembayaran", icon: "card" },
    { key: "akun", label: "Akun", icon: "user" },
  ],
};

export const ROLE_LABEL = { admin: "Admin", owner: "Owner", penghuni: "Penghuni" };

export function NavLink({ item, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        "w-full flex items-center gap-3 pl-5 pr-4 py-3 text-sm font-semibold tracking-wide border-l-4 transition-colors text-left",
        active ? "bg-[#f2f3ff] border-[#00236f] text-[#00236f]" : "border-transparent text-[#444651] hover:bg-[#f6f6fb]"
      )}
    >
      <Icon path={icons[item.icon]} className="w-[18px] h-[18px] shrink-0" />
      {item.label}
    </button>
  );
}

export function SidebarContent({ role, page, go, onLogout }) {
  return (
    <>
      <div className="border-b border-[#e3e3ea] h-16 flex items-center px-6 shrink-0">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-[#1e3a8a] flex items-center justify-center">
            <Icon path={icons.building} className="w-4 h-4 text-white" strokeWidth={2} />
          </span>
          <div>
            <h1 className="text-lg font-bold text-[#00236f] leading-tight">Raja Kost</h1>
            <p className="text-xs text-[#444651]">Management System</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto py-4 flex flex-col gap-1">
        {NAV[role].map((item) => (
          <NavLink key={item.key} item={item} active={page === item.key} onClick={() => go(item.key)} />
        ))}
      </nav>
      <div className="border-t border-[#e3e3ea] p-4">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold text-[#444651] hover:bg-[#f6f6fb]">
          <Icon path={icons.logout} className="w-[18px] h-[18px]" />
          Keluar
        </button>
      </div>
    </>
  );
}

export function Topbar({ onMenuClick, userLabel, roleLabel }) {
  return (
    <header className="bg-white border-b border-[#e3e3ea] h-16 shrink-0 flex items-center justify-between px-4 md:px-6 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button className="md:hidden p-2 -ml-2 text-[#444651]" onClick={onMenuClick}>
          <Icon path={icons.menu} className="w-5 h-5" />
        </button>
        <div className="hidden sm:block relative">
          <Input icon={<Icon path={icons.search} className="w-4 h-4" />} placeholder="Cari..." className="w-56 !py-2" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-[#444651] hover:text-[#131b2e]"><Icon path={icons.bell} className="w-5 h-5" /></button>
        <button className="text-[#444651] hover:text-[#131b2e] hidden sm:block"><Icon path={icons.help} className="w-5 h-5" /></button>
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-[#dce1ff] border border-[#c5c5d3] flex items-center justify-center text-xs font-bold text-[#1e3a8a]">
            {userLabel.slice(0, 2).toUpperCase()}
          </span>
          <span className="hidden sm:block text-sm">
            <div className="font-semibold text-[#131b2e] leading-tight">{userLabel}</div>
            <div className="text-xs text-[#6b7280] leading-tight">{roleLabel}</div>
          </span>
        </div>
      </div>
    </header>
  );
}

export function Layout({ role, page, go, onLogout, userLabel, children }) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  return (
    <div className="min-h-screen bg-[#faf8ff] flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-[260px] bg-white border-r border-[#e3e3ea] fixed inset-y-0 left-0 z-30">
        <SidebarContent role={role} page={page} go={go} onLogout={onLogout} />
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setDrawerOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[260px] bg-white flex flex-col">
            <div className="flex justify-end p-2 border-b border-[#e3e3ea]">
              <button onClick={() => setDrawerOpen(false)} className="p-2 text-[#444651]"><Icon path={icons.close} className="w-4 h-4" /></button>
            </div>
            <SidebarContent role={role} page={page} go={(k) => { go(k); setDrawerOpen(false); }} onLogout={onLogout} />
          </aside>
        </div>
      )}

      <div className="flex-1 md:ml-[260px] flex flex-col min-w-0">
        <Topbar onMenuClick={() => setDrawerOpen(true)} userLabel={userLabel} roleLabel={ROLE_LABEL[role]} />
        <main className="flex-1 p-4 md:p-6 max-w-[1280px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
