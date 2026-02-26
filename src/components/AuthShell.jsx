import { useState } from "react";

/* ── Layout wrapper ─────────────────────────────── */
export function AuthShell({ children }) {
  return (
    <div style={{
      paddingTop: 80, minHeight: "100vh",
      display: "grid", gridTemplateColumns: "1fr 1fr",
    }}>
      {/* Left brand panel */}
      <div style={{
        background: "var(--bark)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 80, position: "relative", overflow: "hidden",
      }}>
        {[600, 400, 220].map(s => (
          <div key={s} style={{
            position: "absolute", width: s, height: s, borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.06)",
            top: "50%", left: "50%", transform: "translate(-50%,-50%)",
          }} />
        ))}
        <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "2rem", fontWeight: 400, letterSpacing: "0.3em",
            textTransform: "uppercase", color: "var(--ivory)", marginBottom: 12,
          }}>Lumière</div>
          <div style={{ width: 40, height: 1, background: "var(--rose)", margin: "16px auto" }} />
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.1rem", fontStyle: "italic", color: "var(--blush)",
          }}>Beauty Elevated</div>
          <p style={{
            marginTop: 24, fontSize: "0.75rem",
            color: "rgba(230,210,200,0.55)", lineHeight: 1.8, maxWidth: 260,
          }}>
            加入我们，探索精致护肤的仪式感
          </p>
        </div>
      </div>

      {/* Right form area */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center", padding: 80,
      }}>
        <div style={{ width: "100%", maxWidth: 400 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ── Reusable form primitives ───────────────────── */
export function Field({ label, children }) {
  return (
    <div>
      <label style={{
        display: "block",
        fontSize: "0.6rem", fontWeight: 500, letterSpacing: "0.2em",
        textTransform: "uppercase", color: "var(--text-light)", marginBottom: 8,
      }}>{label}</label>
      {children}
    </div>
  );
}

export function Input({ type, placeholder, value, onChange }) {
  const [focus, setFocus] = useState(false);
  return (
    <input
      type={type} placeholder={placeholder} value={value} onChange={onChange}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
      style={{
        width: "100%", padding: "13px 0",
        background: "transparent", border: "none",
        borderBottom: `1px solid ${focus ? "var(--rose)" : "var(--border-mid)"}`,
        fontFamily: "'Jost', sans-serif", fontSize: "0.88rem",
        fontWeight: 300, color: "var(--text)", outline: "none",
        transition: "border-color 0.25s",
      }}
    />
  );
}

export function SubmitBtn({ disabled, children }) {
  const [h, setH] = useState(false);
  return (
    <button type="submit" disabled={disabled}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        width: "100%", padding: "17px",
        fontFamily: "'Jost', sans-serif",
        fontSize: "0.63rem", fontWeight: 500, letterSpacing: "0.22em",
        textTransform: "uppercase", border: "none", cursor: disabled ? "not-allowed" : "pointer",
        background: disabled ? "var(--text-light)" : (h ? "var(--rose)" : "var(--bark)"),
        color: "var(--ivory)", transition: "background 0.25s",
      }}>
      {children}
    </button>
  );
}

export function GoogleBtn({ onClick, loading }) {
  const [h, setH] = useState(false);
  return (
    <button type="button" onClick={onClick} disabled={loading}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        width: "100%", padding: "13px 20px",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
        border: "1px solid var(--border-mid)", cursor: loading ? "not-allowed" : "pointer",
        background: h ? "var(--cream)" : "var(--white)",
        fontFamily: "'Jost', sans-serif", fontSize: "0.75rem",
        fontWeight: 400, color: "var(--text)", transition: "background 0.25s",
      }}>
      {/* Google G logo */}
      <svg width="17" height="17" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      {loading ? "跳转中..." : "使用 Google 账号继续"}
    </button>
  );
}

export function Divider() {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 14, margin: "22px 0",
      fontSize: "0.63rem", color: "var(--text-light)", letterSpacing: "0.1em",
    }}>
      <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
      或
      <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
    </div>
  );
}

export function ErrBox({ msg }) {
  if (!msg) return null;
  return (
    <div style={{
      background: "#fee2e2", borderLeft: "3px solid #ef4444",
      padding: "11px 14px", fontSize: "0.74rem", color: "#991b1b",
    }}>{msg}</div>
  );
}

export function OkBox({ msg }) {
  if (!msg) return null;
  return (
    <div style={{
      background: "#d1fae5", borderLeft: "3px solid #059669",
      padding: "11px 14px", fontSize: "0.74rem", color: "#065f46",
    }}>{msg}</div>
  );
}
