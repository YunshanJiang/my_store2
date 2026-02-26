export default function Bottle({ colorGradient, capGradient, size = "md", float = false }) {
  const S = {
    sm:  { bw: 52,  bh: 88,  cw: 14, ch: 20 },
    md:  { bw: 80,  bh: 136, cw: 20, ch: 28 },
    lg:  { bw: 130, bh: 220, cw: 32, ch: 44 },
    xl:  { bw: 190, bh: 320, cw: 44, ch: 60 },
  }[size];

  return (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{
        width: S.cw, height: S.ch,
        background: capGradient,
        borderRadius: "4px 4px 0 0",
      }} />
      <div style={{
        width: S.bw, height: S.bh,
        background: colorGradient,
        borderRadius: "42% 42% 22% 22% / 28% 28% 12% 12%",
        boxShadow: "0 18px 50px rgba(80,40,20,0.18), inset 0 1px 0 rgba(255,255,255,0.45)",
        animation: float ? "float 4s ease-in-out infinite" : "none",
      }} />
    </div>
  );
}
