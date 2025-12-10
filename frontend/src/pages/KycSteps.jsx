
import React, { useState } from "react";
import UploadForm from "../components/UploadForm";

const steps = [
  { id: 1, title: "Details" },
  { id: 2, title: "Upload" },
  { id: 3, title: "Confirm" }
];

export default function KycSteps() {
  const [active, setActive] = useState(1);
  const [submitted, setSubmitted] = useState(null);

  return (
    <div className="page page-kyc">
      <div className="card kyc-card">
        <div className="kyc-header">
          <h2>Complete your KYC</h2>
          <p className="muted">Follow these simple steps to submit identity documents.</p>
        </div>

        <div className="stepper-wrap">
          {steps.map((s) => (
            <div key={s.id} className={`step ${s.id === active ? "active" : s.id < active ? "done" : ""}`}>
              <div className="dot">{s.id}</div>
              <div className="stitle">{s.title}</div>
            </div>
          ))}
        </div>

        <div className="step-panel">
          {active === 1 && (
            <div>
              <p>Enter basic details about yourself.</p>
              <div className="controls-row">
                <button className="btn btn-ghost" onClick={() => setActive(2)}>Next: Upload</button>
              </div>
            </div>
          )}

          {active === 2 && (
            <div>
              <UploadForm onSuccess={(id) => { setSubmitted(id); setActive(3); }} />
              <div className="controls-row">
                <button className="btn btn-ghost" onClick={() => setActive(1)}>Back</button>
              </div>
            </div>
          )}

          {active === 3 && (
            <div className="confirm">
              {submitted ? (
                <>
                  <h3>Submission received</h3>
                  <p>Your KYC ID: <strong>{submitted}</strong></p>
                  <p>Admin will review and update the status shortly.</p>
                  <div className="controls-row">
                    <button className="btn btn-primary" onClick={() => { setActive(1); setSubmitted(null); }}>Submit another</button>
                  </div>
                </>
              ) : (
                <p>No recent submission detected. Please upload a document.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
