"use client";

import React from "react";
import Sidebar from "./sidebar";
import Header from "./header";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", backgroundColor: "var(--bg-primary)" }}>
      {/* Sidebar Panel */}
      <Sidebar />

      {/* Main Content Area */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        marginLeft: "260px",
        paddingTop: "70px",
        minWidth: 0
      }}>
        {/* Header Panel */}
        <Header />

        {/* Dashboard Main Workspace */}
        <main style={{
          flex: 1,
          padding: "2rem",
          overflowY: "auto"
        }}>
          {children}
        </main>
      </div>
    </div>
  );
}
