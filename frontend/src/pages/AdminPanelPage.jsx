
import React from "react";
import { useNavigate } from "react-router-dom";
import AdminPanel from "../components/AdminPanel";

export default function AdminPanelPage() {
  const token = localStorage.getItem("admin_token");
  const nav = useNavigate();

  if (!token) {
    nav("/admin");
    return null;
  }

  return (
    <div className="page page-admin">
      <AdminPanel token={token} onLogout={() => { localStorage.removeItem("admin_token"); nav("/admin"); }} />
    </div>
  );
}
