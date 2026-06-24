import React from "react";

export default function AssetsPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <h2 style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-highlight)" }}>Thư viện Asset</h2>
      <div className="glass-card" style={{ padding: "3rem", textAlign: "center" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📁</div>
        <p style={{ color: "var(--text-secondary)" }}>Thư viện asset của bạn đang trống. Tải lên video, ảnh hoặc âm thanh để bắt đầu.</p>
      </div>
    </div>
  );
}
