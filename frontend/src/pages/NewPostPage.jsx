import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../api/http";

export default function NewPostPage() {
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");

    const res = await apiFetch("/posts/", {
      method: "POST",
      body: JSON.stringify({ title, body }),
    }, { auth: true });

    if (!res.ok) { setErr("Failed to create post"); return; }

    const post = await res.json();
    nav(`/posts/${post.id}`);
  }

  return (
    <div className="card">
      <h2>New Post</h2>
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
        <button className="btn" type="submit">Create</button>
      </form>
    </div>
  );
}
