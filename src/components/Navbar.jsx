import { useContext, useState } from "react";
import { useAuthActions } from "@convex-dev/auth/react";
import { AppCtx } from "../App.jsx";

export default function Navbar() {
  const { navigate, currentUser, showToast } = useContext(AppCtx);
  const { signOut } = useAuthActions();

  const handleSignOut = async () => {
    await signOut();
    showToast("已退出登录");
    navigate("home");
  };

  const initial = currentUser
    ? (currentUser.name || currentUser.email || "?")[0].toUpperCase()
    : "";

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "18px 52px",
      background: "rgba(250,248,245,0.93)",
      backdropFilter: "blur(14px)",
      borderBottom: "1px solid var(--border)",
    }}>
      {/* Logo */}
      <span onClick={() => navigate("home")} style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "1.45rem", fontWeight: 400, letterSpacing: "0.28em",
        textTransform: "uppercase", color: "var(--bark)", cursor: "pointer",
      }}>
        LUMIÈRE
      </span>

      {/* Links */}
      <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
        <NavLink onClick={() => navigate("home")}>Collection</NavLink>
        <NavLink>Rituals</NavLink>
        <NavLink>About</NavLink>

        {currentUser ? (
          /* ── Logged-in state ── */
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {currentUser.image
              ? <img src={currentUser.image} style={{ width: 30, height: 30, borderRadius: "50%", objectFit: "cover" }} />
              : <Avatar>{initial}</Avatar>
            }
            <span style={{ fontSize: "0.75rem", color: "var(--text-light)" }}>
              {currentUser.name || currentUser.email}
            </span>
            <Btn onClick={handleSignOut}>退出</Btn>
          </div>
        ) : (
          /* ── Guest state ── */
          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={() => navigate("login")}>登录</Btn>
            <Btn filled onClick={() => navigate("register")}>注册</Btn>
          </div>
        )}
      </div>
    </nav>
  );
}

function NavLink({ onClick, children }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        background: "none", border: "none", cursor: "pointer",
        fontFamily: "'Jost', sans-serif",
        fontSize: "0.7rem", fontWeight: 400, letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: h ? "var(--rose)" : "var(--text-light)",
        transition: "color 0.25s",
      }}>
      {children}
    </button>
  );
}

function Btn({ onClick, children, filled }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: "0.63rem", fontWeight: 500, letterSpacing: "0.18em",
        textTransform: "uppercase", padding: "9px 22px",
        border: "1px solid var(--rose)", cursor: "pointer",
        background: filled ? (h ? "var(--deep-rose)" : "var(--rose)") : (h ? "var(--rose)" : "transparent"),
        color: filled ? "var(--white)" : (h ? "var(--white)" : "var(--rose)"),
        transition: "all 0.25s",
      }}>
      {children}
    </button>
  );
}

function Avatar({ children }) {
  return (
    <div style={{
      width: 30, height: 30, borderRadius: "50%",
      background: "var(--blush)",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: "0.62rem", fontWeight: 500, color: "var(--bark)",
    }}>
      {children}
    </div>
  );
}
