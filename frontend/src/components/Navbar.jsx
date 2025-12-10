
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const loc = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("admin_token");

  const logout = () => {
    localStorage.removeItem("admin_token");
    navigate("/");
    // small reload to reset admin UI
    window.location.reload();
  };

  return (
    <header className="nav-header">
      <div className="nav-left">
        <Link to="/" className="brand">
          <div className="brand-mark">DK</div>
          <div className="brand-text">
            <strong>Digital KYC</strong>
            <div className="brand-sub">Drop-off · Lift (OCR)</div>
          </div>
        </Link>
      </div>

      <nav className="nav-right">
        <Link className={loc.pathname === "/" ? "nav-link active" : "nav-link"} to="/">Home</Link>
        <Link className={loc.pathname === "/kyc" ? "nav-link active" : "nav-link"} to="/kyc">Start KYC</Link>
        {!token ? (
          <Link className={loc.pathname.startsWith("/admin") ? "nav-link active" : "nav-link"} to="/admin">Admin</Link>
        ) : (
          <button className="nav-cta" onClick={logout}>Logout</button>
        )}
      </nav>
    </header>
  );
}
