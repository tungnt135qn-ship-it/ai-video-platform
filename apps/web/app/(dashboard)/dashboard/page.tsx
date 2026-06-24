import React from "react";

export default function DashboardPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-highlight)" }}>Studio Dashboard</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
        <div className="glass-card" style={{ padding: "2rem" }}>
          <h3 style={{ marginBottom: "1rem", color: "var(--accent-cyan)" }}>Tổng quan Dự án</h3>
          <p style={{ color: "var(--text-secondary)" }}>Bạn hiện đang có 0 dự án hoạt động.</p>
        </div>
        <div className="glass-card" style={{ padding: "2rem" }}>
          <h3 style={{ marginBottom: "1rem", color: "var(--accent-purple)" }}>Hạn mức Credit</h3>
          <p style={{ color: "var(--text-secondary)" }}>Sử dụng: 0 / 1,250 credits.</p>
        </div>
      </div>
    </div>
  );
}
