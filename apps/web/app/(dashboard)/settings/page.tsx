import React from "react";

export default function SettingsPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-highlight)" }}>Cài đặt</h2>
      <div className="glass-card" style={{ padding: "2rem" }}>
        <h3 style={{ marginBottom: "1.5rem", color: "var(--accent-purple)" }}>Thông tin Studio</h3>
        <p style={{ color: "var(--text-secondary)" }}>Cấu hình workspace và các API keys liên kết.</p>
      </div>
    </div>
  );
}
