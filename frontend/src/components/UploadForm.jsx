
import React, { useState } from "react";

export default function UploadForm({ onSuccess }) {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", documentType: "" });
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!form.fullName || form.fullName.length < 2) return "Enter a valid full name";
    if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email)) return "Enter a valid email";
    if (!file) return "Attach a document file";
    return null;
  };

  const submit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (v) return setMsg(v);

    setLoading(true);
    setMsg("");
    const fd = new FormData();
    Object.keys(form).forEach(k => fd.append(k, form[k]));
    fd.append("document", file);

    try {
      const base = import.meta.env.VITE_API_BASE || "http://localhost:5000";
      const res = await fetch(`${base}/api/kyc`, { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) {
        setMsg("Submitted successfully — ID: " + data.userId);
        setForm({ fullName: "", email: "", phone: "", documentType: "" });
        setFile(null);
        if (onSuccess) onSuccess(data.userId);
      } else {
        setMsg(data.message || "Submission failed");
      }
    } catch (err) {
      setMsg("Network error");
    }
    setLoading(false);
  };

  return (
    <form className="upload-form" onSubmit={submit}>
      <div className="grid-2">
        <div className="form-row">
          <label>Full name</label>
          <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Your full name" />
        </div>
        <div className="form-row">
          <label>Email</label>
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
        </div>
      </div>

      <div className="grid-2">
        <div className="form-row">
          <label>Phone</label>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91..." />
        </div>
        <div className="form-row">
          <label>Document type</label>
          <input value={form.documentType} onChange={(e) => setForm({ ...form, documentType: e.target.value })} placeholder="Aadhaar, Passport..." />
        </div>
      </div>

      <div className="form-row">
        <label>Document (jpg, png, pdf)</label>
        <input type="file" accept=".jpg,.jpeg,.png,.pdf" onChange={(e) => setFile(e.target.files[0])} />
      </div>

      <div className="actions-row">
        <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? "Uploading..." : "Submit KYC"}</button>
        <button type="button" className="btn btn-ghost" onClick={() => { setForm({ fullName: "", email: "", phone: "", documentType: "" }); setFile(null); setMsg(""); }}>Reset</button>
      </div>

      {msg && <div className="form-message">{msg}</div>}
    </form>
  );
}
