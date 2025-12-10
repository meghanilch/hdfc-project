
import React, { useEffect, useState } from "react";
import KycModal from "./KycModal";

export default function AdminPanel({ token, onLogout }) {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  const limit = 10;

  const fetchList = async () => {
    setLoading(true);
    const base = import.meta.env.VITE_API_BASE || "http://localhost:5000";
    const params = new URLSearchParams();
    if (status) params.append("status", status);
    if (q) params.append("q", q);
    params.append("page", page);
    params.append("limit", limit);

    try {
      const res = await fetch(`${base}/api/kyc?${params.toString()}`, { headers: { Authorization: "Bearer " + token }});
      const data = await res.json();
      if (res.ok) {
        // support older API that returns array vs object { items, total }
        if (Array.isArray(data)) {
          setItems(data);
          setTotal(data.length);
        } else {
          setItems(data.items || []);
          setTotal(data.total || (data.items ? data.items.length : 0));
        }
      } else {
        alert(data.message || "Failed to fetch");
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
    setLoading(false);
  };

  useEffect(() => { fetchList(); /* eslint-disable-next-line */ }, [page]);

  const applyFilter = () => { setPage(1); fetchList(); };

  const updateStatus = async (id, newStatus) => {
    const base = import.meta.env.VITE_API_BASE || "http://localhost:5000";
    try {
      const res = await fetch(`${base}/api/kyc/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ status: newStatus })
      });
      const d = await res.json();
      if (res.ok) fetchList();
      else alert(d.message || "Status update failed");
    } catch (e) { alert("Network error"); }
  };

  const statusBadge = (s) => {
    if (s === "approved") return <span className="badge green">Approved</span>;
    if (s === "rejected") return <span className="badge red">Rejected</span>;
    return <span className="badge gray">Pending</span>;
  };

  return (
    <div className="card admin-card">
      <div className="admin-top">
        <h2>KYC Submissions</h2>
        <div>
          <button className="btn btn-ghost" onClick={onLogout}>Logout</button>
        </div>
      </div>

      <div className="filters">
        <input className="search" placeholder="Search name or email" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <button className="btn btn-primary" onClick={applyFilter}>Apply</button>
        <button className="btn btn-ghost" onClick={() => { setQ(""); setStatus(""); setPage(1); fetchList(); }}>Reset</button>
      </div>

      {loading ? <div>Loading...</div> : (
        <>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Created</th><th>Name</th><th>Email</th><th>Doc</th><th>OCR</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={7}>No submissions found</td></tr>
              ) : items.map(it => (
                <tr key={it._id}>
                  <td>{new Date(it.createdAt).toLocaleString()}</td>
                  <td>{it.fullName}</td>
                  <td>{it.email}</td>
                  <td>{it.documentFile ? <a target="_blank" rel="noreferrer" href={`${import.meta.env.VITE_API_BASE || "http://localhost:5000"}/uploads/${it.documentFile}`}>View</a> : '—'}</td>
                  <td>{it.ocrText ? <button className="btn-ghost small" onClick={() => setSelected(it)}>Preview</button> : '—'}</td>
                  <td>{statusBadge(it.status)}</td>
                  <td>
                    <button className="btn btn-primary small" onClick={() => updateStatus(it._id, "approved")}>Approve</button>
                    <button className="btn btn-red small" onClick={() => updateStatus(it._id, "rejected")}>Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            <button className="btn btn-ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
            <div>Page {page}</div>
            <button className="btn btn-ghost" disabled={items.length < limit} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        </>
      )}

      <KycModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
