import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiFetch } from "../api/http";
import { useAuth } from "../auth/AuthContext";

export default function PostPage() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [err, setErr] = useState("");

  async function load() {
    setErr("");

    const pRes = await apiFetch(`/posts/${id}/`, { method: "GET" }, { auth: false });
    if (!pRes.ok) { setErr("Post not found"); return; }
    setPost(await pRes.json());

    const cRes = await apiFetch(`/posts/${id}/comments/`, { method: "GET" }, { auth: false });
    if (cRes.ok) setComments(await cRes.json());
  }

  useEffect(() => { load(); }, [id]);

  async function addComment(e) {
    e.preventDefault();
    if (!text.trim()) return;

    const res = await apiFetch(`/posts/${id}/comments/`, {
      method: "POST",
      body: JSON.stringify({ text }),
    }, { auth: true });

    if (!res.ok) { setErr("Need login to comment"); return; }

    setText("");
    await load();
  }

  async function deletePost() {
    if (!confirm("Delete this post?")) return;

    const res = await apiFetch(`/posts/${id}/`, { method: "DELETE" }, { auth: true });
    if (!res.ok) { setErr("Delete failed (maybe not author?)"); return; }

    nav("/");
  }

  if (err) return <div className="card">{err}</div>;
  if (!post) return <div className="card">Loading...</div>;

  const isAuthor = user && post.author && user.id === post.author.id;

  return (
    <div>
      <div className="card">
        <h2 style={{ marginTop: 0 }}>{post.title}</h2>
        <div className="muted">by {post.author?.username}</div>
        <p>{post.body}</p>

        {isAuthor && (
          <div style={{ display: "flex", gap: 10 }}>
            <Link className="btn" to={`/posts/${id}/edit`}>Edit</Link>
            <button className="btn" onClick={deletePost}>Delete</button>
          </div>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Comments</h3>

        {comments.map(c => (
          <div key={c.id} style={{ padding: "10px 0", borderBottom: "1px solid #1b1f2a" }}>
            <div className="muted">{c.author?.username}</div>
            <div>{c.text}</div>
          </div>
        ))}

        <form onSubmit={addComment} style={{ marginTop: 12 }}>
          <div className="muted">Add comment</div>
          <textarea className="input" rows={3} value={text} onChange={e => setText(e.target.value)} />
          <div style={{ marginTop: 10 }}>
            <button className="btn" type="submit">Send</button>
          </div>
        </form>
      </div>
    </div>
  );
}
