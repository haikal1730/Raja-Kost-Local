import React from "react";
import { Layout } from "./layout";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import ForgotPasswordPage from "./pages/ForgotPassword";
import DashboardAdminPage from "./pages/DashboardAdmin";
import DataKamarPage from "./pages/DataKamar";
import DataPenghuniPage from "./pages/DataPenghuni";
import FasilitasPage from "./pages/Fasilitas";
import PemesananPage from "./pages/Pemesanan";
import PembayaranAdminPage from "./pages/Pembayaran";
import LaporanPage from "./pages/Laporan";
import DashboardOwnerPage from "./pages/DashboardOwner";
import DashboardPenghuniPage from "./pages/DashboardPenghuni";
import CariKamarPage from "./pages/CariKamar";
import PembayaranPenghuniPage from "./pages/PembayaranPenghuni";
import ProfilPage from "./pages/Profil";

export default function App() {
  const [user, setUser] = React.useState(null); // { id, username, role, nama, penghuni_id? }
  const [authView, setAuthView] = React.useState("login"); // "login" | "register" | "forgot-password"
  const [page, setPage] = React.useState("dashboard");
  const [booking, setBooking] = React.useState(null);

  const handleLogin = (u) => { setUser(u); setPage("dashboard"); };
  const handleLogout = () => { setUser(null); setAuthView("login"); setPage("dashboard"); setBooking(null); };

  if (!user) {
    if (authView === "register") {
      return <RegisterPage onRegistered={handleLogin} onBackToLogin={() => setAuthView("login")} />;
    }
    if (authView === "forgot-password") {
      return <ForgotPasswordPage onBackToLogin={() => setAuthView("login")} />;
    }
    return <LoginPage onLogin={handleLogin} onGoRegister={() => setAuthView("register")} onGoForgotPassword={() => setAuthView("forgot-password")} />;
  }

  const pages = {
    admin: {
      dashboard: <DashboardAdminPage />,
      kamar: <DataKamarPage />,
      penghuni: <DataPenghuniPage />,
      fasilitas: <FasilitasPage />,
      pemesanan: <PemesananPage />,
      pembayaran: <PembayaranAdminPage />,
      laporan: <LaporanPage />,
      akun: <ProfilPage user={user} />,
    },
    owner: {
      dashboard: <DashboardOwnerPage />,
      kamar: <DataKamarPage />,
      penghuni: <DataPenghuniPage />,
      laporan: <LaporanPage />,
      akun: <ProfilPage user={user} />,
    },
    penghuni: {
      dashboard: <DashboardPenghuniPage user={user} go={setPage} booking={booking} />,
      "cari-kamar": <CariKamarPage user={user} booking={booking} onBook={setBooking} />,
      "pembayaran-saya": <PembayaranPenghuniPage user={user} />,
      akun: <ProfilPage user={user} />,
    },
  };

  const current = pages[user.role][page] || pages[user.role].dashboard;

  return (
    <Layout role={user.role} page={page} go={setPage} onLogout={handleLogout} userLabel={user.nama}>
      {current}
    </Layout>
  );
}
