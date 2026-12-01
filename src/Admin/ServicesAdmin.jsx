import { useEffect, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { api } from "../api";

const empty = { id: null, title: "", text: "", image: "" };

export default function ServicesAdmin() {
  const [items, setItems] = useState(null);
  const [edit, setEdit] = useState(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => { api("/services").then(setItems).catch((e) => setError(e.message)); }, []);

  const save = async (e) => {
    e.preventDefault();
    setError("");
    const form = new FormData();
    form.append("title", edit.title);
    form.append("text", edit.text);
    if (file) form.append("image", file);
    try {
      const s = await api(edit.id ? `/services/${edit.id}` : "/services", { method: edit.id ? "PUT" : "POST", form });
      setItems((prev) => (edit.id ? prev.map((x) => (x.id === s.id ? s : x)) : [...prev, s]));
      setEdit(null);
      setFile(null);
    } catch (err) {
      setError(err.message);
    }
  };
  const remove = async (s) => {
    if (!confirm(`Delete "${s.title}"?`)) return;
    await api(`/services/${s.id}`, { method: "DELETE" });
    setItems((prev) => prev.filter((x) => x.id !== s.id));
  };

  if (!items) return error ? <p className="adm-error">{error}</p> : <p className="muted">Loading...</p>;

  return (
    <>
      <div className="row between">
        <h1>Services</h1>
        <button className="btn" onClick={() => { setEdit(empty); setFile(null); }}><Plus size={16} /> Add service</button>
      </div>

      {edit && (
        <form onSubmit={save} className="adm-card">
          <h3>{edit.id ? "Edit service" : "New service"}</h3>
          <label>Title<input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} required maxLength={80} /></label>
          <label>Description<textarea rows={3} value={edit.text} onChange={(e) => setEdit({ ...edit, text: e.target.value })} required maxLength={400} /></label>
          <label>Image {edit.id && <small className="muted">(leave empty to keep current)</small>}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files[0])} />
          </label>
          {error && <p className="adm-error">{error}</p>}
          <div className="row">
            <button className="btn">Save</button>
            <button type="button" className="btn ghost" onClick={() => setEdit(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="adm-services">
        {items.map((s) => (
          <div key={s.id} className="adm-card svc">
            {s.image && <img src={s.image} alt={s.title} />}
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="row">
                <button className="btn ghost" onClick={() => { setEdit(s); setFile(null); }}><Pencil size={16} /> Edit</button>
                <button className="btn danger" onClick={() => remove(s)}><Trash2 size={16} /> Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
