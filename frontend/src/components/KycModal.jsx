// src/components/KycModal.jsx
import React from "react";

export default function KycModal({ item, onClose }) {
  if (!item) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>KYC Details</h3>
          <button className="btn-ghost small" onClick={onClose}>Close</button>
        </div>

        <div className="modal-body">
          <div className="modal-row">
            <strong>Name:</strong> <span>{item.fullName}</span>
          </div>
          <div className="modal-row">
            <strong>Email:</strong> <span>{item.email}</span>
          </div>
          <div className="modal-row">
            <strong>Document:</strong>
            {item.documentFile ? (
              <a target="_blank" rel="noreferrer" href={`${import.meta.env.VITE_API_BASE || "http://localhost:5000"}/uploads/${item.documentFile}`}>View file</a>
            ) : <span>—</span>}
          </div>

          <div className="modal-section">
            <strong>OCR Text</strong>
            <pre className="ocr-text">{item.ocrText || "No OCR text extracted."}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
