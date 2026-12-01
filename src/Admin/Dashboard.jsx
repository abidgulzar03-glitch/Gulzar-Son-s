import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

function ChangePassword({ onDone }) {
  const [f, setF] = useState({ current: "", next: "" });
  const [msg, setMsg] = useState(null);
  const submit = async (e) => {
    e.preventDefault();
    try {
      await api("/auth/password", { method: "POST", body: f });
      setMsg({ ok: true, text: "Password changed." });
      setF({ current: "", next: "" });
      onDone();
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    }
  };
  return (
    <form onSubmit={submit} className="adm-card inline-form">
      <h3>Change password</h3>
      <input type="password" placeholder="Current password" value={f.current} onChange={(e) => setF({ ...f, current: e.target.value })} required />
      <input type="password" placeholder="New password (8+ characters)" value={f.next} onChange={(e) => setF({ ...f, next: e.target.value })} required />
      <button className="btn">Update</button>
      {msg && <p className={msg.ok ? "adm-ok" : "adm-error"}>{msg.text}</p>}
    </form>
  );
}

export default function Dashboard() {
  const [s, setS] = useState(null);
  const [error, setError] = useState("");
  const load = () => api("/admin/stats").then(setS).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  if (error) return <p className="adm-error">{error}</p>;
  if (!s) return <p className="muted">Loading...</p>;

  const maxDay = Math.max(1, ...s.days.map((d) => d.count));
  const maxCat = Math.max(1, ...Object.values(s.gallery.byCategory));

  return (
    <>
      <h1>Dashboard</h1>
      {s.isDefaultPassword && <div className="adm-warn">You are still using the default password. Please change it below.</div>}

      <div className="adm-stats">
        <Link to="/admin/messages" className="adm-card stat"><b>{s.messages.unread}</b><span>Unread messages</span></Link>
        <Link to="/admin/messages" className="adm-card stat"><b>{s.messages.total}</b><span>Total messages</span></Link>
        <Link to="/admin/gallery" className="adm-card stat"><b>{s.gallery.total}</b><span>Gallery images</span></Link>
        <Link to="/admin/services" className="adm-card stat"><b>{s.services}</b><span>Services</span></Link>
      </div>

      <div className="adm-grid2">
        <div className="adm-card">
          <h3>Messages — last 7 days</h3>
          <div className="bars">
            {s.days.map((d) => (
              <div key={d.date} className="bar-col">
                <span>{d.count}</span>
                <div className="bar" style={{ height: `${(d.count / maxDay) * 100}%` }} />
                <small>{new Date(d.date).toLocaleDateString("en", { weekday: "short" })}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="adm-card">
          <h3>Gallery by category</h3>
          {Object.entries(s.gallery.byCategory).map(([c, n]) => (
            <div key={c} className="hbar"><span>{c}</span><div><i style={{ width: `${(n / maxCat) * 100}%` }} /></div><b>{n}</b></div>
          ))}
        </div>
      </div>

      <div className="adm-card">
        <h3>Recent messages</h3>
        {s.recent.length === 0 && <p className="muted">No messages yet.</p>}
        {s.recent.map((m) => (
          <Link to="/admin/messages" key={m.id} className="recent">
            <b>{m.firstName} {m.lastName}</b> {!m.read && <em className="dot">new</em>}
            <span>{m.subject}</span>
            <small>{new Date(m.createdAt).toLocaleString()}</small>
          </Link>
        ))}
      </div>

      <ChangePassword onDone={load} />
    </>
  );
}
