import { Link, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";
import RequireAuth from "./auth/RequireAuth";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PostsPage from "./pages/PostsPage";
import PostPage from "./pages/PostPage";
import NewPostPage from "./pages/NewPostPage";
import EditPostPage from "./pages/EditPostPage";

export default function App() {
  const { user, logout } = useAuth();

  return (
    <div>
      <header className="topbar">
        <Link className="brand" to="/">MiniBlog</Link>

        <nav className="nav">
          <Link to="/">Posts</Link>
          {user && <Link to="/new">New Post</Link>}
        </nav>

        <div className="authbox">
          {user ? (
            <>
              <span className="muted">Hi, {user.username}</span>
              <button className="btn" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="btn" to="/login">Login</Link>
              <Link className="btn" to="/register">Register</Link>
            </>
          )}
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<PostsPage />} />
          <Route path="/posts/:id" element={<PostPage />} />

          <Route path="/new" element={
            <RequireAuth><NewPostPage /></RequireAuth>
          }/>

          <Route path="/posts/:id/edit" element={
            <RequireAuth><EditPostPage /></RequireAuth>
          }/>

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>
    </div>
  );
}
