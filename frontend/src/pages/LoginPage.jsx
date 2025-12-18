import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    const ok = await login(username, password);
    if (!ok) setErr("Wrong username/password");
    else nav("/");
  }

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={onSubmit}>
        <div className="field">
          <div className="muted">Username</div>
          <input className="input" value={username} onChange={e => setUsername(e.target.value)} />
        </div>
        <div className="field">
          <div className="muted">Password</div>
          <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        {err && <div className="err">{err}</div>}
        <button className="btn" type="submit">Sign in</button>
      </form>
    </div>
  );
}
