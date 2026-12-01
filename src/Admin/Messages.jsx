import { useEffect, useMemo, useState } from "react";
import { Trash2, Reply, Mail } from "lucide-react";
import { api } from "../api";

export default function Messages() {
  const [items, setItems] = useState(null);
  const [open, setOpen] = useState(null);
  const [q, setQ] = useState("");
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { api("/messages").then(setItems).catch((e) => setError(e.message)); }, []);

  const filtered = useMemo(() => {
    const t = q.toLowerCase();
    return (items || []).filter((m) =>
      (!onlyUnread || !m.read) &&
      `${m.firstName} ${m.lastName} ${m.email} ${m.subject} ${m.message}`.toLowerCase().includes(t));
  }, [items, q, onlyUnread]);

  const setRead = async (m, read) => {
    const u = await api(`/messages/${m.id}`, { method: "PATCH", body: { read } });
    setItems((prev) => prev.map((x) => (x.id === m.id ? u : x)));
  };
  const view = (m) => {
    setOpen(open === m.id ? null : m.id);
    if (!m.read) setRead(m, true);
  };
  const remove = async (m) => {
    if (!confirm("Delete this message?")) return;
    await api(`/messages/${m.id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((x) => x.id !== m.id));
  };

  if (error) return <p className="adm-error">{error}</p>;
  if (!items) return <p className="muted">Loading...</p>;

  return (
    <>
      <h1>Messages</h1>
      <div className="adm-bar">
        <input placeholder="Search messages..." value={q} onChange={(e) => setQ(e.target.value)} />
        <label className="check"><input type="checkbox" checked={onlyUnread} onChange={(e) => setOnlyUnread(e.target.checked)} /> Unread only</label>
      </div>
      {filtered.length === 0 && <p className="muted">No messages found.</p>}
      {filtered.map((m) => (
        <div key={m.id} className={`adm-card msg ${m.read ? "" : "unread"}`}>
          <div className="msg-head" onClick={() => view(m)}>
            <div><b>{m.firstName} {m.lastName}</b> <span className="muted">&lt;{m.email}&gt;</span></div>
            <div className="msg-subj">{m.subject}</div>
            <small>{new Date(m.createdAt).toLocaleString()}</small>
          </div>
          {open === m.id && (
            <div className="msg-body">
              <p>{m.message}</p>
              <div className="row">
                <a className="btn" href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + m.subject)}`}><Reply size={16} /> Reply</a>
                <button className="btn ghost" onClick={() => setRead(m, false)}><Mail size={16} /> Mark unread</button>
                <button className="btn danger" onClick={() => remove(m)}><Trash2 size={16} /> Delete</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </>
  );
}
