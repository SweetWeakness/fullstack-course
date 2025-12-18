import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiFetch } from "../api/http";

export default function EditPostPage() {
  const { id } = useParams();
  const nav = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      const res = await apiFetch(`/posts/${id}/`, { method: "GET" }, { auth: false });
      if (!res.ok) { setErr("Post not found"); return; }
      const p = await res.json();
      setTitle(p.title);
      setBody(p.body);
    })();
  }, [id]);

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");

    const res = await apiFetch(`/posts/${id}/`, {
      method: "PATCH", // можно PUT, но PATCH проще (частичные изменения)
      body: JSON.stringify({ title, body }),
    }, { auth: true });

    if (!res.ok) { setErr("Update failed (maybe not author?)"); return; }
    nav(`/posts/${id}`);
  }

  return (
    <div className="card">
      <h2>Edit Post</h2>
      <form onSubmit={onSubmit}>
        <div className="field">
          <div className="muted">Title</div>
          <input className="input" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="field">
          <div className="muted">Body</div>
          <textarea className="input" rows={8} value={body} onChange={e => setBody(e.target.value)} />
        </div>
        {err && <div className="err">{err}</div>}
        <button className="btn" type="submit">Save</button>
      </form>
    </div>
  );
}
