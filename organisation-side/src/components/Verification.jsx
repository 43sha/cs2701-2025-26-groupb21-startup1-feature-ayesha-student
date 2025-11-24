import React, { useState } from "react";
import "../pages/FundTracker.css"; // reuse modal classes

export default function Verification({ onCancel, onVerified }) {
  const [code, setCode] = useState("");

  return (
    <div className="create-modal-overlay">
      <div className="create-modal" style={{ maxWidth: 520 }}>
        <button className="create-close" onClick={onCancel}>✖</button>

        <h2>Transaction Authentication</h2>
        <p style={{ color: "#666", marginTop: 6 }}>
          All transactions are verified using 2FA for security. Add your bank details under Settings &gt; Payment &amp; Security.
        </p>

        <div className="scroll-area" style={{ maxHeight: "50vh" }}>
          <form
            className="create-form"
            onSubmit={(e) => {
              e.preventDefault();
              onVerified(code);
            }}
          >
            <label>
              Enter the verification code sent to your email
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. 123456"
              />
            </label>

            <div className="create-actions">
              <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
              <button type="submit" className="btn-create">Verify & Complete</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
