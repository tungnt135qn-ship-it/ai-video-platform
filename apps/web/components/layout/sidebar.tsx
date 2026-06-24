"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  
  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: "📊" },
    { name: "Dự án", href: "/projects", icon: "🎬" },
    { name: "Thư viện Asset", href: "/assets", icon: "📁" },
    { name: "Giao dịch & Credits", href: "/billing", icon: "💳" },
    { name: "Cài đặt", href: "/settings", icon: "⚙️" },
  ];

  return (
    <aside style={{
      width: "260px",
      height: "100vh",
      position: "fixed",
      left: 0,
      top: 0,
      background: "rgba(31, 40, 51, 0.35)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      borderRight: "1px solid rgba(255, 255, 255, 0.08)",
      padding: "2rem 1.5rem",
      display: "flex",
      flexDirection: "column",
      gap: "2.5rem",
      zIndex: 100
    }}>
      {/* Platform Branding */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", paddingLeft: "0.5rem" }}>
        <span style={{ fontSize: "1.75rem", textShadow: "0 0 10px rgba(102,252,241,0.5)" }}>🌌</span>
        <span className="text-glow-gradient" style={{ fontWeight: 800, fontSize: "1.25rem", letterSpacing: "-0.02em" }}>
          AI VIDEO STUDIO
        </span>
      </div>

      {/* Navigation Menu */}
      <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {menuItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link key={item.name} href={item.href} style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              padding: "0.85rem 1rem",
              borderRadius: "var(--radius-md)",
              color: isActive ? "var(--accent-cyan)" : "var(--text-secondary)",
              backgroundColor: isActive ? "rgba(102, 252, 241, 0.08)" : "transparent",
              border: isActive ? "1px solid rgba(102, 252, 241, 0.15)" : "1px solid transparent",
              fontWeight: isActive ? 600 : 500,
              textDecoration: "none",
              transition: "all var(--transition-fast)"
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                e.currentTarget.style.color = "var(--text-primary)";
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.03)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                e.currentTarget.style.color = "var(--text-secondary)";
                e.currentTarget.style.backgroundColor = "transparent";
              }
            }}
            >
              <span style={{ fontSize: "1.25rem" }}>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Workspace Footer Section */}
      <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem", borderRadius: "var(--radius-md)", background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-glass)" }}>
        <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))", display: "flex", alignItems: "center", justifyContent: "center", color: "#000", fontWeight: 700, fontSize: "0.875rem" }}>
          AD
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.1rem", overflow: "hidden" }}>
          <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-highlight)" }}>Admin Workspace</span>
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Pro Plan</span>
        </div>
      </div>
    </aside>
  );
}
