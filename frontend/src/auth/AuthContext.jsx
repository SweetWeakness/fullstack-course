import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiFetch, clearTokens, setTokens, getAccess } from "../api/http";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);      // {id, username}
  const [loading, setLoading] = useState(true);

  async function loadMe() {
    const access = getAccess();
    if (!access) {
      setUser(null);
      setLoading(false);
      return;
    }

    const res = await apiFetch("/auth/me/", { method: "GET" }, { auth: true });
    if (!res.ok) {
      clearTokens();
      setUser(null);
      setLoading(false);
      return;
    }

    setUser(await res.json());
    setLoading(false);
  }

  useEffect(() => { loadMe(); }, []);

  async function login(username, password) {
    const res = await apiFetch(
      "/auth/token/",
      { method: "POST", body: JSON.stringify({ username, password }) },
      { auth: false }
    );
    if (!res.ok) return false;

    const data = await res.json(); // {refresh, access}
    setTokens(data);
    await loadMe();
    return true;
  }

  async function register(username, password) {
    const res = await apiFetch(
      "/auth/register/",
      { method: "POST", body: JSON.stringify({ username, password }) },
      { auth: false }
    );
    if (!res.ok) return false;

    return login(username, password);
  }

  function logout() {
    clearTokens();
    setUser(null);
  }

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
