"use client";

import React from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  // Simple Breadcrumb Resolution
  const getBreadcrumbs = () => {
    if (pathname === "/" || pathname === "/dashboard") return ["Dashboard", "Tổng quan"];
    
    const parts = pathname.split("/").filter(Boolean);
    return parts.map((part) => {
      if (part === "projects") return "Dự án";
      if (part === "assets") return "Thư viện Asset";
      if (part === "billing") return "Giao dịch & Credits";
      if (part === "settings") return "Cài đặt";
      return part.charAt(0).toUpperCase() + part.slice(1);
    });
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header style={{
      height: "70px",
      position: "fixed",
      top: 0,
      right: 0,
      left: "260px",
      background: "rgba(11, 12, 16, 0.5)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      padding: "0 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      zIndex: 90
    }}>
      {/* Breadcrumb Navigation */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem" }}>
        <span style={{ color: "var(--text-muted)" }}>Studio</span>
        {breadcrumbs.map((crumb, idx) => (
          <React.Fragment key={crumb}>
            <span style={{ color: "var(--text-muted)" }}>/</span>
            <span style={{
              color: idx === breadcrumbs.length - 1 ? "var(--accent-cyan)" : "var(--text-secondary)",
              fontWeight: idx === breadcrumbs.length - 1 ? 600 : 400
            }}>
              {crumb}
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Top Header Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        {/* Credits Status Indicator */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          background: "rgba(102, 252, 241, 0.06)",
          border: "1px solid rgba(102, 252, 241, 0.15)",
          padding: "0.4rem 0.85rem",
          borderRadius: "var(--radius-full)",
          fontSize: "0.85rem"
        }}>
          <span style={{ color: "var(--accent-cyan)" }}>⚡</span>
          <span style={{ color: "var(--text-secondary)" }}>Credits:</span>
          <span style={{ fontWeight: 700, color: "var(--accent-cyan)" }}>1,250</span>
        </div>

        {/* Profile Avatar Placeholder */}
        <div style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          border: "1px solid var(--border-color)",
          background: "#1f2833",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1rem"
        }}>
          👤
        </div>
      </div>
    </header>
  );
}
