export default function Toast({ message, visible }) {
  return (
    <div style={{
      position: "fixed", bottom: 32, right: 32, zIndex: 9999,
      background: "var(--bark)", color: "var(--ivory)",
      padding: "14px 22px", fontSize: "0.78rem", letterSpacing: "0.04em",
      pointerEvents: "none",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(12px)",
      transition: "opacity 0.3s, transform 0.3s",
    }}>
      {message}
    </div>
  );
}
