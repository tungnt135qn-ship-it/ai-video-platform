import React from "react";

export default function BillingPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-highlight)" }}>Giao dịch & Credits</h2>
      <div className="glass-card" style={{ padding: "2rem" }}>
        <h3 style={{ color: "var(--accent-cyan)", marginBottom: "1rem" }}>Tài khoản Credit</h3>
        <p style={{ fontSize: "2rem", fontWeight: 800, color: "var(--text-highlight)", marginBottom: "1.5rem" }}>1,250 <span style={{ fontSize: "1rem", color: "var(--text-secondary)" }}>Credits khả dụng</span></p>
        <button style={{
          background: "transparent",
          border: "1px solid var(--accent-cyan)",
          padding: "0.75rem 1.5rem",
          borderRadius: "var(--radius-md)",
          color: "var(--accent-cyan)",
          fontWeight: 700,
          cursor: "pointer",
        }}>Mua thêm Credits</button>
      </div>
    </div>
  );
}
