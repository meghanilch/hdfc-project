
import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div>
          <h1>Fast & Secure KYC Drop-off</h1>
          <p className="lede">
            Upload identity documents, let our OCR extract text, and review submissions from the admin panel.
            Built for quick review — perfect for capstone demos.
          </p>
          <div style={{ marginTop: 18 }}>
            <Link className="btn-primary" to="/kyc">Start KYC</Link>
            <a className="btn-ghost" href="#how" style={{ marginLeft: 12 }}>How it works</a>
          </div>
        </div>

      </section>

      <section id="how" className="steps-summary">
        <h3>How it works</h3>
        <div className="features">
          <div className="feature">
            <strong>1. Drop-off</strong>
            <p>Users upload documents using an easy form.</p>
          </div>
          <div className="feature">
            <strong>2. Lift (OCR)</strong>
            <p>Tesseract.js extracts text to make documents searchable.</p>
          </div>
          <div className="feature">
            <strong>3. Review</strong>
            <p>Admins approve or reject submissions via the panel.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
