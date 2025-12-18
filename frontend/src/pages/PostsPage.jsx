import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api/http";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [err, setErr] = useState("");

  async function load() {
    setErr("");
    const res = await apiFetch("/posts/", { method: "GET" }, { auth: false });
    if (!res.ok) { setErr("Failed to load posts"); return; }
    setPosts(await res.json());
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>Posts</h2>
      {err && <div className="err">{err}</div>}
      {posts.map(p => (
        <div className="card" key={p.id}>
          <h3 style={{ marginTop: 0 }}>
            <Link to={`/posts/${p.id}`}>{p.title}</Link>
          </h3>
          <div className="muted">by {p.author?.username} • comments: {p.comments_count ?? 0}</div>
          <p>{p.body.slice(0, 160)}{p.body.length > 160 ? "..." : ""}</p>
        </div>
      ))}
    </div>
  );
}
