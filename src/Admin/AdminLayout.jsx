import { Suspense, useState } from "react";
import { Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Mail, Images, Hammer, LogOut, Menu, Clapperboard } from "lucide-react";
import { getToken, setToken } from "../api";
import "./admin.css";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/messages", label: "Messages", icon: Mail },
  { to: "/admin/gallery", label: "Gallery", icon: Images },
  { to: "/admin/services", label: "Services", icon: Hammer },
  { to: "/admin/instagram", label: "Instagram", icon: Clapperboard },
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  if (!getToken()) return <Navigate to="/admin/login" replace />;

  const logout = () => {
    setToken(null);
    navigate("/admin/login");
  };

  return (
    <div className="adm">
      <aside className={`adm-side ${open ? "open" : ""}`}>
        <div className="adm-brand">Gulzar &amp; Son&apos;s<small>Admin</small></div>
        <nav>
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <button className="adm-logout" onClick={logout}><LogOut size={18} /> Log out</button>
      </aside>
      {open && <div className="adm-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
      <div className="adm-main">
        <header className="adm-top">
          <button className="adm-burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><Menu /></button>
          <a href="/" target="_blank" rel="noreferrer">View website ↗</a>
        </header>
        <main className="adm-content">
          <Suspense fallback={<p className="muted">Loading...</p>}><Outlet /></Suspense>
        </main>
      </div>
    </div>
  );
}
