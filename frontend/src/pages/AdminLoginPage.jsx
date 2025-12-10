
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLoginPage() {
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    setLoading(true); setErr("");
    const base = import.meta.env.VITE_API_BASE || "http://localhost:5000";
    try {
      const res = await fetch(`${base}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: u, password: p })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("admin_token", data.token);
        nav("/admin/panel");
      } else setErr(data.message || "Login failed");
    } catch (e) {
      setErr("Network error");
    }
    setLoading(false);
  };

  return (
    <div className="page page-admin-login">
      <div className="card auth-card">
        <h2>Admin Login</h2>
        <form onSubmit={login}>
          <div className="form-row">
            <label>Username</label>
            <input value={u} onChange={(e) => setU(e.target.value)} required />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input type="password" value={p} onChange={(e) => setP(e.target.value)} required />
          </div>

          <div style={{ marginTop: 12 }}>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </div>

          {err && <div className="error">{err}</div>}
        </form>
      </div>
    </div>
  );
}
