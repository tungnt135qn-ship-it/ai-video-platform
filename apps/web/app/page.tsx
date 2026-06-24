import { VIDEO_DEFAULTS, PORTS } from "@repo/shared";

export default function Home() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", padding: "2rem" }}>
      <main style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", maxWidth: "1200px", margin: "0 auto", width: "100%", zIndex: 1 }}>
        
        {/* Glow Background Gradient */}
        <div style={{
          position: "absolute",
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(102, 252, 241, 0.15) 0%, rgba(138, 43, 226, 0.05) 50%, transparent 100%)",
          filter: "blur(50px)",
          zIndex: -1,
          pointerEvents: "none"
        }} />

        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <h1 className="text-glow-gradient" style={{ fontSize: "3.5rem", fontWeight: 800, letterSpacing: "-0.05em", marginBottom: "1rem" }}>
            AI Video Production Platform
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.25rem", maxWidth: "600px", margin: "0 auto" }}>
            Nền tảng tự động hóa sản xuất video và phim ngắn thông qua quy trình Reference-controlled và Shot-based.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", width: "100%", marginBottom: "4rem" }}>
          
          {/* Card 1: System Configuration */}
          <div className="glass-card" style={{ padding: "2rem" }}>
            <h3 style={{ color: "var(--accent-cyan)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }}>
              <span style={{ fontSize: "1.5rem" }}>⚙️</span> Cấu hình Video mặc định
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem", color: "var(--text-primary)" }}>
              <li style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>Landscape Aspect Ratio:</span>
                <span style={{ fontWeight: 600, color: "var(--text-highlight)" }}>{VIDEO_DEFAULTS.ASPECT_RATIO_LANDSCAPE}</span>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>Portrait Aspect Ratio:</span>
                <span style={{ fontWeight: 600, color: "var(--text-highlight)" }}>{VIDEO_DEFAULTS.ASPECT_RATIO_PORTRAIT}</span>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>Độ phân giải Preview:</span>
                <span style={{ fontWeight: 600, color: "var(--text-highlight)" }}>{VIDEO_DEFAULTS.PREVIEW_WIDTH}x{VIDEO_DEFAULTS.PREVIEW_HEIGHT}</span>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>Độ phân giải Final:</span>
                <span style={{ fontWeight: 600, color: "var(--text-highlight)" }}>{VIDEO_DEFAULTS.FINAL_WIDTH}x{VIDEO_DEFAULTS.FINAL_HEIGHT}</span>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>Khung hình (FPS):</span>
                <span style={{ fontWeight: 600, color: "var(--text-highlight)" }}>{VIDEO_DEFAULTS.FPS} FPS</span>
              </li>
            </ul>
          </div>

          {/* Card 2: Ports Mapping */}
          <div className="glass-card" style={{ padding: "2rem" }}>
            <h3 style={{ color: "var(--accent-purple)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }}>
              <span style={{ fontSize: "1.5rem" }}>🔌</span> Địa chỉ Cổng Dịch vụ
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem", color: "var(--text-primary)" }}>
              <li style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "var(--text-secondary)" }}>Frontend Web Dashboard:</span>
                <code style={{ background: "rgba(255,255,255,0.05)", padding: "0.2rem 0.5rem", borderRadius: "4px", color: "var(--accent-cyan)" }}>Port {PORTS.WEB}</code>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "var(--text-secondary)" }}>NestJS Core API:</span>
                <code style={{ background: "rgba(255,255,255,0.05)", padding: "0.2rem 0.5rem", borderRadius: "4px", color: "var(--accent-cyan)" }}>Port {PORTS.API}</code>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "var(--text-secondary)" }}>AI Gateway Service:</span>
                <code style={{ background: "rgba(255,255,255,0.05)", padding: "0.2rem 0.5rem", borderRadius: "4px", color: "var(--accent-cyan)" }}>Port {PORTS.AI_GATEWAY}</code>
              </li>
              <li style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "var(--text-secondary)" }}>Render Workers Node:</span>
                <code style={{ background: "rgba(255,255,255,0.05)", padding: "0.2rem 0.5rem", borderRadius: "4px", color: "var(--accent-cyan)" }}>Port {PORTS.WORKER}</code>
              </li>
            </ul>
          </div>

          {/* Card 3: Execution System Status */}
          <div className="glass-card" style={{ padding: "2rem" }}>
            <h3 style={{ color: "var(--color-success)", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 600 }}>
              <span style={{ fontSize: "1.5rem" }}>🛡️</span> Trạng thái Monorepo
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ width: "10px", height: "10px", backgroundColor: "var(--color-success)", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 10px var(--color-success)" }}></span>
                <span>Turborepo Workspace Linked</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ width: "10px", height: "10px", backgroundColor: "var(--color-success)", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 10px var(--color-success)" }}></span>
                <span>Shared Configs Active</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ width: "10px", height: "10px", backgroundColor: "var(--color-success)", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 10px var(--color-success)" }}></span>
                <span>API Gateway Scaffolded</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ width: "10px", height: "10px", backgroundColor: "var(--color-success)", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 10px var(--color-success)" }}></span>
                <span>Database Package Ready</span>
              </div>
            </div>
          </div>

        </div>

      </main>

      <footer style={{ borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.875rem", zIndex: 1 }}>
        <p>© 2026 AI Video Production Platform. Built with Next.js 15, Turborepo & Drizzle.</p>
      </footer>
    </div>
  );
}
