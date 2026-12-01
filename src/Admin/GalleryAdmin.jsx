import { useEffect, useRef, useState } from "react";
import { Trash2, Upload } from "lucide-react";
import { api } from "../api";

const CATS = ["Kitchens", "Wardrobes", "Furniture", "Restoration"];

export default function GalleryAdmin() {
  const [items, setItems] = useState(null);
  const [filter, setFilter] = useState("All");
  const [category, setCategory] = useState("Kitchens");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef(null);

  useEffect(() => { api("/gallery").then(setItems).catch((e) => setError(e.message)); }, []);

  const uploadFiles = async (e) => {
    const files = [...e.target.files];
    if (!files.length) return;
    setBusy(true);
    setError("");
    for (const file of files) {
      const form = new FormData();
      form.append("category", category);
      form.append("image", file);
      try {
        const item = await api("/gallery", { method: "POST", form });
        setItems((prev) => [item, ...prev]);
      } catch (err) {
        setError(`${file.name}: ${err.message}`);
      }
    }
    setBusy(false);
    fileRef.current.value = "";
  };

  const changeCat = async (g, c) => {
    const u = await api(`/gallery/${g.id}`, { method: "PATCH", body: { category: c } });
    setItems((prev) => prev.map((x) => (x.id === g.id ? u : x)));
  };
  const remove = async (g) => {
    if (!confirm("Delete this image from the gallery?")) return;
    await api(`/gallery/${g.id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((x) => x.id !== g.id));
  };

  if (!items) return error ? <p className="adm-error">{error}</p> : <p className="muted">Loading...</p>;
  const shown = filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <>
      <h1>Gallery</h1>
      <div className="adm-card inline-form">
        <h3>Upload images</h3>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={uploadFiles} hidden />
        <button className="btn" disabled={busy} onClick={() => fileRef.current.click()}><Upload size={16} /> {busy ? "Uploading..." : "Choose images"}</button>
        <small className="muted">JPG, PNG or WebP, up to 8 MB each.</small>
        {error && <p className="adm-error">{error}</p>}
      </div>

      <div className="tabs">
        {["All", ...CATS].map((c) => (
          <button key={c} className={filter === c ? "active" : ""} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>

      <div className="adm-photos">
        {shown.map((g) => (
          <div key={g.id} className="photo">
            <img src={g.src} alt={g.category} loading="lazy" />
            <div className="photo-bar">
              <select value={g.category} onChange={(e) => changeCat(g, e.target.value)}>{CATS.map((c) => <option key={c}>{c}</option>)}</select>
              <button className="icon danger" onClick={() => remove(g)} aria-label="Delete"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
