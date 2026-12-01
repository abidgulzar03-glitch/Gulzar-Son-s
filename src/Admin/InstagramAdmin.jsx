import { useEffect, useState } from "react";
import { ExternalLink, Plus, Trash2 } from "lucide-react";
import { api } from "../api";

export default function InstagramAdmin() {
  const [data, setData] = useState(null);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("/admin/instagram").then(setData).catch((e) => setError(e.message));
  }, []);

  const run = async (request) => {
    setBusy(true);
    setError("");
    try {
      setData(await request());
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  };

  const add = async (e) => {
    e.preventDefault();
    if (await run(() => api("/admin/instagram", { method: "POST", body: { url } }))) setUrl("");
  };

  const remove = (item) => {
    if (!confirm("Remove this item from the website?")) return;
    run(() => api(`/admin/instagram/${item.code}`, { method: "DELETE" }));
  };

  if (!data) return error ? <p className="adm-error">{error}</p> : <p className="muted">Loading...</p>;

  return (
    <>
      <h1>Instagram</h1>

      {data.sync.enabled && data.sync.ok && (
        <div className="adm-warn">Automatic sync is on. The website shows your newest posts and reels from Instagram, so the list below is only a backup.</div>
      )}
      {data.sync.enabled && !data.sync.ok && (
        <div className="adm-warn">Automatic sync is not working ({data.sync.error}). Check the token. The list below is used if no synced posts are available.</div>
      )}

      <form onSubmit={add} className="adm-card inline-form">
        <h3>Add a post or reel</h3>
        <input type="url" inputMode="url" placeholder="https://www.instagram.com/reel/..." value={url} onChange={(e) => setUrl(e.target.value)} aria-label="Instagram link" required />
        <button className="btn" disabled={busy}><Plus size={16} /> Add</button>
        <small className="muted">On Instagram, open the post, tap Share, then Copy link. Newest items appear first automatically.</small>
        {error && <p className="adm-error">{error}</p>}
      </form>

      {data.items.length === 0 && <p className="muted">No links added yet.</p>}
      {data.items.map((item) => (
        <div key={item.code} className="adm-card link-row">
          <div>
            <b>{item.type === "reel" ? "Reel" : "Post"}</b>
            <small className="muted">{item.date ? new Date(item.date).toLocaleDateString("en-IN", { dateStyle: "medium" }) : ""}</small>
            <span>{item.url}</span>
          </div>
          <a className="btn ghost" href={item.url} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Open</a>
          <button className="btn danger" onClick={() => remove(item)} disabled={busy}><Trash2 size={16} /> Remove</button>
        </div>
      ))}
    </>
  );
}
