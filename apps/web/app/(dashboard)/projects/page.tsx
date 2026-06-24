import React from "react";

export default function ProjectsPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-highlight)" }}>Danh sách Dự án</h2>
      <div className="glass-card" style={{ padding: "2rem", textAlign: "center" }}>
        <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>Chưa có dự án nào được tạo.</p>
        <button style={{
          background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))",
          border: "none",
          padding: "0.75rem 1.5rem",
          borderRadius: "var(--radius-md)",
          color: "#000",
          fontWeight: 700,
          cursor: "pointer",
          boxShadow: "var(--shadow-neon)"
        }}>Tạo dự án mới</button>
      </div>
    </div>
  );
}
